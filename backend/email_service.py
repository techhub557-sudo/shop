import os
import resend
import asyncio
from dotenv import load_dotenv
import logging

load_dotenv()

resend.api_key = os.getenv('RESEND_API_KEY')
SENDER_EMAIL = os.getenv('SENDER_EMAIL')
ADMIN_EMAIL = os.getenv('ADMIN_EMAIL')

logger = logging.getLogger(__name__)

def generate_order_email_html(order_data: dict) -> str:
    """Generate beautiful HTML email template for order confirmation"""
    customer = order_data['customer']
    items = order_data['items']
    total = order_data['total']
    order_id = order_data['order_id']
    
    items_html = ""
    for item in items:
        items_html += f"""
        <tr>
            <td style="padding: 15px; border-bottom: 1px solid #eee;">
                <img src="{item['image']}" alt="{item['name']}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;" />
            </td>
            <td style="padding: 15px; border-bottom: 1px solid #eee;">
                <p style="margin: 0; font-weight: 600; color: #333;">{item['name'][:60]}...</p>
            </td>
            <td style="padding: 15px; border-bottom: 1px solid #eee; text-align: center;">
                <p style="margin: 0; color: #666;">{item['quantity']}</p>
            </td>
            <td style="padding: 15px; border-bottom: 1px solid #eee; text-align: right;">
                <p style="margin: 0; font-weight: 600; color: #991b1b;">₹ {item['price'] * item['quantity']:,}</p>
            </td>
        </tr>
        """
    
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Order - Pothys</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f9fafb;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; padding: 20px;">
            <tr>
                <td align="center">
                    <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <!-- Header -->
                        <tr>
                            <td style="background: linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%); padding: 40px 20px; text-align: center;">
                                <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: bold;">POTHYS</h1>
                                <p style="margin: 10px 0 0 0; color: #fef3c7; font-size: 16px;">New Order Received</p>
                            </td>
                        </tr>
                        
                        <!-- Order ID -->
                        <tr>
                            <td style="padding: 30px 40px; border-bottom: 3px solid #fef3c7;">
                                <p style="margin: 0; color: #666; font-size: 14px;">Order ID</p>
                                <h2 style="margin: 5px 0 0 0; color: #991b1b; font-size: 24px; font-weight: bold;">#{order_id}</h2>
                            </td>
                        </tr>
                        
                        <!-- Customer Details -->
                        <tr>
                            <td style="padding: 30px 40px; background-color: #fef3c7;">
                                <h3 style="margin: 0 0 20px 0; color: #991b1b; font-size: 18px;">Customer Information</h3>
                                <table width="100%">
                                    <tr>
                                        <td style="padding: 8px 0;">
                                            <p style="margin: 0; color: #666; font-size: 14px;"><strong>Name:</strong> {customer['name']}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0;">
                                            <p style="margin: 0; color: #666; font-size: 14px;"><strong>Email:</strong> {customer['email']}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0;">
                                            <p style="margin: 0; color: #666; font-size: 14px;"><strong>Phone:</strong> {customer['phone']}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0;">
                                            <p style="margin: 0; color: #666; font-size: 14px;"><strong>Address:</strong><br/>{customer['address']}</p>
                                            <p style="margin: 5px 0 0 0; color: #666; font-size: 14px;">{customer.get('city', '')}, {customer.get('state', '')} - {customer.get('pincode', '')}</p>
                                        </td>
                                    </tr>
                                    {f'<tr><td style="padding: 8px 0;"><p style="margin: 0; color: #666; font-size: 14px;"><strong>Notes:</strong> {customer.get("notes", "")}</p></td></tr>' if customer.get('notes') else ''}
                                </table>
                            </td>
                        </tr>
                        
                        <!-- Order Items -->
                        <tr>
                            <td style="padding: 30px 40px;">
                                <h3 style="margin: 0 0 20px 0; color: #991b1b; font-size: 18px;">Order Items</h3>
                                <table width="100%" cellpadding="0" cellspacing="0">
                                    <thead>
                                        <tr style="background-color: #f9fafb;">
                                            <th style="padding: 12px; text-align: left; font-size: 14px; color: #666;">Image</th>
                                            <th style="padding: 12px; text-align: left; font-size: 14px; color: #666;">Product</th>
                                            <th style="padding: 12px; text-align: center; font-size: 14px; color: #666;">Qty</th>
                                            <th style="padding: 12px; text-align: right; font-size: 14px; color: #666;">Price</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {items_html}
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                        
                        <!-- Total -->
                        <tr>
                            <td style="padding: 30px 40px; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);">
                                <table width="100%">
                                    <tr>
                                        <td style="padding: 10px 0; border-bottom: 2px solid #d97706;">
                                            <p style="margin: 0; font-size: 16px; color: #666;">Subtotal</p>
                                        </td>
                                        <td style="padding: 10px 0; text-align: right; border-bottom: 2px solid #d97706;">
                                            <p style="margin: 0; font-size: 16px; font-weight: 600; color: #333;">₹ {total:,}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 10px 0; border-bottom: 2px solid #d97706;">
                                            <p style="margin: 0; font-size: 16px; color: #666;">Shipping</p>
                                        </td>
                                        <td style="padding: 10px 0; text-align: right; border-bottom: 2px solid #d97706;">
                                            <p style="margin: 0; font-size: 16px; font-weight: 600; color: #059669;">FREE</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 15px 0 0 0;">
                                            <p style="margin: 0; font-size: 20px; font-weight: bold; color: #991b1b;">TOTAL</p>
                                        </td>
                                        <td style="padding: 15px 0 0 0; text-align: right;">
                                            <p style="margin: 0; font-size: 24px; font-weight: bold; color: #991b1b;">₹ {total:,}</p>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                        
                        <!-- Footer -->
                        <tr>
                            <td style="padding: 30px 40px; text-align: center; background-color: #f9fafb; border-top: 1px solid #e5e7eb;">
                                <p style="margin: 0 0 10px 0; color: #666; font-size: 14px;">Thank you for choosing Pothys!</p>
                                <p style="margin: 0; color: #999; font-size: 12px;">© {datetime.now().year} Pothys. All rights reserved.</p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    """
    
    return html_content

async def send_order_email(order_data: dict) -> dict:
    """Send order confirmation email to admin"""
    try:
        html_content = generate_order_email_html(order_data)
        
        params = {
            "from": SENDER_EMAIL,
            "to": [ADMIN_EMAIL],
            "subject": f"New Order #{order_data['order_id']} - Pothys",
            "html": html_content
        }
        
        # Run in thread to keep FastAPI non-blocking
        email_response = await asyncio.to_thread(resend.Emails.send, params)
        
        logger.info(f"Order email sent successfully to {ADMIN_EMAIL}")
        return {
            "status": "success",
            "message": f"Order confirmation sent to {ADMIN_EMAIL}",
            "email_id": email_response.get("id")
        }
    except Exception as e:
        logger.error(f"Failed to send order email: {str(e)}")
        return {
            "status": "error",
            "message": f"Failed to send email: {str(e)}"
        }

from datetime import datetime
