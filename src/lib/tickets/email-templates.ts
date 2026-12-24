function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getPortalUrl(): string {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://winterarc.asia').replace(/\/$/, '')
  return `${base}/en/support`
}

function wrapEmailLayout({
  eyebrow,
  heading,
  bodyHtml,
  ctaLabel,
  ctaUrl,
  footerNote,
}: {
  eyebrow: string
  heading: string
  bodyHtml: string
  ctaLabel?: string
  ctaUrl?: string
  footerNote?: string
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F9FC;font-family:'Times New Roman',Times,Georgia,serif;color:#0B1220;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F9FC;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #D5E3EE;">
          <!-- Header -->
          <tr>
            <td style="background-color:#0B1220;padding:24px 32px;border-bottom:3px solid #38BDF8;">
              <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#67E8F9;font-weight:bold;">
                WINTER ARC MYANMAR
              </p>
              <p style="margin:6px 0 0;font-size:20px;color:#FFFFFF;font-weight:normal;letter-spacing:0.2px;">
                Support &amp; Tickets
              </p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#0284C7;font-weight:bold;">
                ${escapeHtml(eyebrow)}
              </p>
              <h1 style="margin:0 0 20px;font-size:24px;line-height:1.3;font-weight:normal;color:#0B1220;">
                ${escapeHtml(heading)}
              </h1>

              <div style="font-size:15px;line-height:1.65;color:#1E293B;">
                ${bodyHtml}
              </div>

              ${
                ctaLabel && ctaUrl
                  ? `<table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:28px;">
                      <tr>
                        <td style="background-color:#0B1220;border-left:3px solid #38BDF8;">
                          <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:bold;color:#FFFFFF;text-decoration:none;letter-spacing:0.4px;">
                            ${escapeHtml(ctaLabel)}
                          </a>
                        </td>
                      </tr>
                    </table>`
                  : ''
              }
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F8FAFC;padding:20px 32px;border-top:1px solid #E2E8F0;font-size:12px;line-height:1.5;color:#52606D;">
              <p style="margin:0;">
                ${escapeHtml(
                  footerNote ||
                    'You are receiving this notification because you verified this email address in Winter Arc Support & Tickets.'
                )}
              </p>
              <p style="margin:8px 0 0;color:#64748B;">
                Winter Arc Myanmar &middot; Support &amp; Tickets Portal
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export function buildOtpVerificationEmail({
  recipientName,
  code,
}: {
  recipientName: string
  code: string
}) {
  const spacedCode = `${code.slice(0, 3)} ${code.slice(3)}`
  const subject = `${code} is your Winter Arc Support & Tickets verification code`
  const text = `Hello ${recipientName},\n\nYour 6-digit verification code for Winter Arc Support & Tickets email notifications is: ${code}\n\nThis code expires in 10 minutes. If you did not request this verification, you can safely ignore this email.\n\nWinter Arc Myanmar`

  const html = wrapEmailLayout({
    eyebrow: 'Email Verification',
    heading: 'Verify your notification email',
    bodyHtml: `
      <p style="margin:0 0 16px;">Hello ${escapeHtml(recipientName)},</p>
      <p style="margin:0 0 20px;">
        Enter the 6-digit verification code below in the <strong>Support &amp; Tickets</strong> portal to activate email notifications for ticket updates and replies.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:24px 0;">
        <tr>
          <td align="center" style="background-color:#F4F9FC;border:1px solid #38BDF8;border-left:4px solid #0B1220;padding:20px;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#52606D;">
              One-Time Verification Code
            </p>
            <p style="margin:0;font-family:'Courier New',Courier,monospace;font-size:32px;font-weight:bold;letter-spacing:8px;color:#0B1220;">
              ${escapeHtml(spacedCode)}
            </p>
          </td>
        </tr>
      </table>
      <p style="margin:0;font-size:13px;color:#52606D;">
        This code expires in <strong>10 minutes</strong>. Do not share this code with anyone.
      </p>
    `,
    footerNote:
      'If you did not request email notifications on Winter Arc Support & Tickets, please ignore this email.',
  })

  return { subject, html, text }
}

export function buildNewTicketEmail({
  ticketCode,
  subject: ticketSubject,
  priority,
  category,
  customerName,
  customerOrg,
  description,
}: {
  ticketCode: string
  subject: string
  priority: string
  category: string
  customerName: string
  customerOrg?: string
  description: string
}) {
  const portalUrl = getPortalUrl()
  const snippet = description.length > 360 ? `${description.slice(0, 360)}...` : description
  const subject = `[${ticketCode}] New ${priority.toUpperCase()} Priority Ticket: ${ticketSubject}`
  const text = `New Support Ticket ${ticketCode}\nPriority: ${priority.toUpperCase()}\nFrom: ${customerName}${customerOrg ? ` (${customerOrg})` : ''}\nSubject: ${ticketSubject}\n\n${snippet}\n\nOpen Support & Tickets: ${portalUrl}`

  const html = wrapEmailLayout({
    eyebrow: `New Ticket · ${ticketCode}`,
    heading: ticketSubject,
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 20px;border:1px solid #D5E3EE;background-color:#F8FAFC;">
        <tr>
          <td style="padding:12px 16px;font-size:13px;border-bottom:1px solid #E2E8F0;">
            <strong>Ticket ID:</strong> <span style="font-family:monospace;">${escapeHtml(ticketCode)}</span>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Priority:</strong> <span style="text-transform:uppercase;">${escapeHtml(priority)}</span>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Category:</strong> ${escapeHtml(category)}
          </td>
        </tr>
        <tr>
          <td style="padding:12px 16px;font-size:13px;">
            <strong>Submitted by:</strong> ${escapeHtml(customerName)}${customerOrg ? ` (${escapeHtml(customerOrg)})` : ''}
          </td>
        </tr>
      </table>
      <p style="margin:0;white-space:pre-line;border-left:3px solid #38BDF8;padding-left:14px;color:#0B1220;">${escapeHtml(snippet)}</p>
    `,
    ctaLabel: 'Open Ticket in Console',
    ctaUrl: portalUrl,
  })

  return { subject, html, text }
}

export function buildTicketReplyEmail({
  ticketCode,
  ticketSubject,
  authorName,
  authorRole,
  replyBody,
}: {
  ticketCode: string
  ticketSubject: string
  authorName: string
  authorRole: string
  replyBody: string
}) {
  const portalUrl = getPortalUrl()
  const roleLabel = authorRole === 'engineer' ? 'Support Engineer' : 'Customer & Partner'
  const snippet = replyBody.length > 400 ? `${replyBody.slice(0, 400)}...` : replyBody
  const subject = `[${ticketCode}] New reply from ${authorName}: ${ticketSubject}`
  const text = `New reply on ticket ${ticketCode} (${ticketSubject})\nFrom: ${authorName} (${roleLabel})\n\n${snippet}\n\nView conversation: ${portalUrl}`

  const html = wrapEmailLayout({
    eyebrow: `New Reply · ${ticketCode}`,
    heading: ticketSubject,
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:14px;color:#52606D;">
        <strong style="color:#0B1220;">${escapeHtml(authorName)}</strong> (${escapeHtml(roleLabel)}) posted a new reply:
      </p>
      <div style="border:1px solid #D5E3EE;border-left:3px solid #0B1220;background-color:#F4F9FC;padding:16px;white-space:pre-line;color:#0B1220;">
        ${escapeHtml(snippet)}
      </div>
    `,
    ctaLabel: 'View Conversation',
    ctaUrl: portalUrl,
  })

  return { subject, html, text }
}

export function buildTicketStatusUpdateEmail({
  ticketCode,
  ticketSubject,
  updatedBy,
  changes,
}: {
  ticketCode: string
  ticketSubject: string
  updatedBy: string
  changes: string[]
}) {
  const portalUrl = getPortalUrl()
  const subject = `[${ticketCode}] Ticket updated: ${ticketSubject}`
  const text = `Your ticket ${ticketCode} (${ticketSubject}) was updated by ${updatedBy}:\n\n- ${changes.join('\n- ')}\n\nView ticket: ${portalUrl}`

  const listItems = changes
    .map(
      (c) =>
        `<li style="margin:0 0 6px;color:#0B1220;">${escapeHtml(c)}</li>`
    )
    .join('')

  const html = wrapEmailLayout({
    eyebrow: `Ticket Update · ${ticketCode}`,
    heading: ticketSubject,
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:14px;color:#52606D;">
        <strong style="color:#0B1220;">${escapeHtml(updatedBy)}</strong> updated your support ticket:
      </p>
      <ul style="margin:0;padding:14px 16px 8px 32px;border:1px solid #D5E3EE;border-left:3px solid #38BDF8;background-color:#F8FAFC;">
        ${listItems}
      </ul>
    `,
    ctaLabel: 'View Ticket Status',
    ctaUrl: portalUrl,
  })

  return { subject, html, text }
}

export function buildCustomerNewTicketEmail({
  ticketCode,
  subject: ticketSubject,
  priority,
  category,
  customerName,
}: {
  ticketCode: string
  subject: string
  priority: string
  category: string
  customerName: string
}) {
  const portalUrl = getPortalUrl()
  const subject = `[${ticketCode}] Ticket received: ${ticketSubject}`
  const text = `Hello ${customerName},\n\nYour support ticket ${ticketCode} has been received.\nSubject: ${ticketSubject}\nPriority: ${priority.toUpperCase()}\nCategory: ${category}\n\nOur support team will review and respond shortly.\n\nView your ticket: ${portalUrl}`

  const html = wrapEmailLayout({
    eyebrow: `Ticket Confirmation · ${ticketCode}`,
    heading: ticketSubject,
    bodyHtml: `
      <p style="margin:0 0 14px;">Hello ${escapeHtml(customerName)},</p>
      <p style="margin:0 0 18px;">
        Your support ticket has been created and logged with our engineering team. You will receive email updates whenever our team replies or updates the status of this ticket.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0;border:1px solid #D5E3EE;background-color:#F8FAFC;">
        <tr>
          <td style="padding:12px 16px;font-size:13px;">
            <strong>Ticket ID:</strong> <span style="font-family:monospace;">${escapeHtml(ticketCode)}</span>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Priority:</strong> <span style="text-transform:uppercase;">${escapeHtml(priority)}</span>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Category:</strong> ${escapeHtml(category)}
          </td>
        </tr>
      </table>
    `,
    ctaLabel: 'View Your Ticket',
    ctaUrl: portalUrl,
  })

  return { subject, html, text }
}

export function buildTicketAssignedEmail({
  ticketCode,
  ticketSubject,
  priority,
  category,
  customerName,
  customerOrg,
  assignedBy,
}: {
  ticketCode: string
  ticketSubject: string
  priority: string
  category: string
  customerName: string
  customerOrg?: string
  assignedBy: string
}) {
  const portalUrl = getPortalUrl()
  const subject = `[${ticketCode}] Assigned to you: ${ticketSubject}`
  const text = `Ticket ${ticketCode} (${ticketSubject}) has been assigned to you by ${assignedBy}.\nPriority: ${priority.toUpperCase()}\nCategory: ${category}\nCustomer: ${customerName}${customerOrg ? ` (${customerOrg})` : ''}\n\nOpen Support & Tickets: ${portalUrl}`

  const html = wrapEmailLayout({
    eyebrow: `Ticket Assigned · ${ticketCode}`,
    heading: ticketSubject,
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:14px;color:#52606D;">
        <strong style="color:#0B1220;">${escapeHtml(assignedBy)}</strong> assigned this ticket to you. You will receive all future email notifications for this ticket.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0;border:1px solid #D5E3EE;background-color:#F8FAFC;">
        <tr>
          <td style="padding:12px 16px;font-size:13px;border-bottom:1px solid #E2E8F0;">
            <strong>Ticket ID:</strong> <span style="font-family:monospace;">${escapeHtml(ticketCode)}</span>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Priority:</strong> <span style="text-transform:uppercase;">${escapeHtml(priority)}</span>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Category:</strong> ${escapeHtml(category)}
          </td>
        </tr>
        <tr>
          <td style="padding:12px 16px;font-size:13px;">
            <strong>Customer:</strong> ${escapeHtml(customerName)}${customerOrg ? ` (${escapeHtml(customerOrg)})` : ''}
          </td>
        </tr>
      </table>
    `,
    ctaLabel: 'Open Assigned Ticket',
    ctaUrl: portalUrl,
  })

  return { subject, html, text }
}
