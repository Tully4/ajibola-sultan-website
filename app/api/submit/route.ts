import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { generateApplicationId } from '@/lib/utils';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { serviceId, serviceTitle, fullName, email, phone, formData, documents } = body;

    if (!serviceId || !fullName || !email || !phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const applicationId = generateApplicationId();

    const { data, error } = await supabaseAdmin
      .from('applications')
      .insert({
        application_id: applicationId,
        service_id: serviceId,
        service_title: serviceTitle,
        full_name: fullName,
        email,
        phone,
        form_data: formData || {},
        documents: documents || [],
        status: 'pending',
      })
      .select()
      .single();

    if (error) throw error;

    // Send email notification (Resend)
    try {
      const resendKey = process.env.RESEND_API_KEY;
      const adminEmail = process.env.ADMIN_EMAIL;

      if (resendKey && adminEmail && resendKey !== 're_placeholder') {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Ajibola SultanNG <noreply@Ajibola Sultanng.com>',
            to: adminEmail,
            subject: `New Application: ${applicationId} — ${serviceTitle}`,
            html: `
              <h2>New Application Received</h2>
              <p><strong>ID:</strong> ${applicationId}</p>
              <p><strong>Service:</strong> ${serviceTitle}</p>
              <p><strong>Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><a href="${process.env.NEXT_PUBLIC_SITE_URL}/admin">View in Admin Dashboard</a></p>
            `,
          }),
        });

        // Confirmation to applicant
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Ajibola SultanNG <noreply@Ajibola Sultanng.com>',
            to: email,
            subject: `Application Received — ${applicationId}`,
            html: `
              <h2>Application Received</h2>
              <p>Hello ${fullName},</p>
              <p>Thank you for your application. Your Application ID is:</p>
              <h3 style="color:#2563EB;font-size:24px;">${applicationId}</h3>
              <p>Use this ID to track your application at: ${process.env.NEXT_PUBLIC_SITE_URL}/track?id=${applicationId}</p>
              <p>We'll contact you shortly.</p>
              <p>Ajibola Sultan Team</p>
            `,
          }),
        });
      }
    } catch {
      // Email failure doesn't block submission
    }

    return NextResponse.json({ applicationId, id: data.id });
  } catch (err) {
    console.error('Submit error:', err);
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 });
  }
}
