export const emailTemplate =async(otp)=>{
    return `<!DOCTYPE html>
          <html lang="en">
          <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Anonymous Message</title>

          <style>
            body {
              margin: 0;
              padding: 0;
              background: #eef2f7;
              font-family: Arial, sans-serif;
            }

            .container {
              max-width: 600px;
              margin: 30px auto;
              background: #ffffff;
              border-radius: 12px;
              overflow: hidden;
            }

            .header {
              background: #4a90e2;
              color: white;
              text-align: center;
              padding: 25px;
            }

            .header h2 {
              margin: 0;
            }

            .content {
              padding: 25px;
              color: #333;
              line-height: 1.6;
            }

            .message-box {
              background: #f4f7fb;
              padding: 15px;
              border-radius: 8px;
              margin: 20px 0;
              font-style: italic;
              border-left: 4px solid #4a90e2;
            }

            .button {
              display: inline-block;
              padding: 12px 20px;
              background: #4a90e2;
              color: #ffffff !important;
              text-decoration: none;
              border-radius: 6px;
              margin-top: 15px;
              font-weight: bold;
            }

            .footer {
              text-align: center;
              padding: 15px;
              font-size: 12px;
              color: #999;
              background: #fafafa;
            }
          </style>
          </head>

          <body>

          <div class="container">

            <div class="header">
              <h2>💌 New Anonymous Message</h2>
            </div>

            <div class="content">
              <p>Hello 👋,</p>

              <p>You received a new anonymous message on <strong>SarahaApp</strong>:</p>

              <div class="message-box">
                This is a sample anonymous message...code : ${otp}
              </div>

              <p>Someone is thinking about you 🤫</p>

              <a href="https://yourapp.com" class="button">Check your inbox</a>

              <p style="margin-top:20px;">Stay awesome ✨</p>
            </div>

            <div class="footer">
              <p>© 2026 SarahaApp — All rights reserved</p>
            </div>

          </div>

          </body>
          </html>`
          }