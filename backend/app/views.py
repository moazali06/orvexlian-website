from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly, AllowAny
from .models import *
from .serializers import *
from rest_framework import generics
from django.contrib.auth import get_user_model
from django.core.mail import EmailMultiAlternatives
from django.conf import settings
from zoneinfo import ZoneInfo  # ✅ Built-in Python 3.9+ no install needed

# =========================
# Our Expert
# =========================
class ExpertViewSet(viewsets.ModelViewSet):
    queryset = Expert.objects.filter(is_active=True)
    serializer_class = ExpertSerializer
    permission_classes = [AllowAny]

# =========================
# Service
# =========================
class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

# =========================
# BLOG CATEGORY
# =========================
class BlogCategoryViewSet(viewsets.ModelViewSet):
    queryset = BlogCategory.objects.all()
    serializer_class = BlogCategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


# ==========================
# BLOG
# ==========================
class BlogViewSet(viewsets.ModelViewSet):
    queryset = Blog.objects.all()
    serializer_class = BlogSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'


# =========================
# CASE STUDY
# =========================
class CaseStudyViewSet(viewsets.ModelViewSet):
    serializer_class = CaseStudySerializer

    def get_queryset(self):
        queryset = CaseStudy.objects.filter(status='published')
        visibility_param = self.request.query_params.get('visibility')
        if visibility_param:
            return queryset.filter(visibility=visibility_param)
        return queryset


# =========================
# CAREER
# =========================
class CareerViewSet(viewsets.ModelViewSet):
    queryset = Career.objects.filter(is_active=True)
    serializer_class = CareerSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


# =========================
# CONTACT (PUBLIC FORM)
# =========================
class ContactInquiryViewSet(viewsets.ModelViewSet):
    queryset = ContactInquiry.objects.all()
    serializer_class = ContactInquirySerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        instance = serializer.save()

        pk_timezone = ZoneInfo('Asia/Karachi')
        created_at_pk = instance.created_at.astimezone(pk_timezone)

        html_message = f"""
        <html>
        <body style="font-family: Arial, sans-serif; color: #333; max-width: 650px; margin: auto; padding: 20px;">

            <div style="background: #0f172a; padding: 20px; border-radius: 8px; text-align: center;">
                <h2 style="color: #ffffff; margin: 0;">TechHyves — New Contact Inquiry</h2>
            </div>

            <div style="padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px; margin-top: 16px;">
                <p style="font-size: 15px;">A new contact inquiry has been submitted. Here are the details:</p>

                <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px; font-weight: bold; width: 160px;">Full Name</td>
                        <td style="padding: 10px;">{instance.full_name}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9; background: #f8fafc;">
                        <td style="padding: 10px; font-weight: bold;">Email</td>
                        <td style="padding: 10px;">
                            <a href="mailto:{instance.email}" style="color: #2563eb;">{instance.email}</a>
                        </td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px; font-weight: bold;">Phone</td>
                        <td style="padding: 10px;">{instance.number}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9; background: #f8fafc;">
                        <td style="padding: 10px; font-weight: bold;">Service</td>
                        <td style="padding: 10px;">{instance.service.name}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px; font-weight: bold;">Budget</td>
                        <td style="padding: 10px;">{instance.budget}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9; background: #f8fafc;">
                        <td style="padding: 10px; font-weight: bold;">Heard About Us</td>
                        <td style="padding: 10px;">{instance.heard_about}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px; font-weight: bold;">Submitted At</td>
                        <td style="padding: 10px;">{created_at_pk.strftime("%d %B %Y, %I:%M %p")} PKT</td>
                    </tr>
                </table>

                <div style="margin-top: 20px;">
                    <p style="font-weight: bold; margin-bottom: 6px;">Project Details:</p>
                    <div style="background: #f8fafc; padding: 14px; border-left: 4px solid #2563eb; border-radius: 4px; font-size: 14px; line-height: 1.6;">
                        {instance.project_details}
                    </div>
                </div>
            </div>

            <div style="text-align: center; margin-top: 16px; font-size: 12px; color: #94a3b8;">
                This is an automated email from TechHyves System.
            </div>

        </body>
        </html>
        """

        plain_message = f"""
        New Contact Inquiry — {instance.full_name}

        Full Name:      {instance.full_name}
        Email:          {instance.email}
        Phone:          {instance.number}
        Service:        {instance.service.name}
        Budget:         {instance.budget}
        Heard About Us: {instance.heard_about}
        Submitted At:   {created_at_pk.strftime("%d %B %Y, %I:%M %p")} PKT

        Project Details:
        {instance.project_details}

        Regards,
        TechHyves System
        """

        subject = f"New Contact Inquiry: {instance.full_name}"
        recipient_list = [ 'info@techhyves.com']  # ✅ Info receive it

        try:
            email = EmailMultiAlternatives(
                subject=subject,
                body=plain_message,
                from_email=settings.DEFAULT_FROM_EMAIL,  # hr@techhyves.com
                to=recipient_list,
            )
            email.attach_alternative(html_message, "text/html")
            email.send(fail_silently=False)
            print("✅ Contact inquiry email sent successfully!")
        except Exception as e:
            print(f"❌ Email failed to send: {e}")


# =========================
# JOB APPLICATION
# =========================
class JobApplicationViewSet(viewsets.ModelViewSet):
    queryset = JobApplication.objects.all()
    serializer_class = JobApplicationSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        
        instance = serializer.save()
        

        # ✅ Pakistan timezone — INSIDE function where instance exists
        pk_timezone = ZoneInfo('Asia/Karachi')
        applied_at_pk = instance.applied_at.astimezone(pk_timezone)

        # ✅ Build full resume URL (normalized to raw for Cloudinary docs/PDFs)
        resume_url = None
        if instance.resume:
            raw_url = self.request.build_absolute_uri(instance.resume.url)
            resume_url = raw_url.replace('/image/upload/', '/raw/upload/', 1)

        # ✅ HTML Email Body
        html_message = f"""
        <html>
        <body style="font-family: Arial, sans-serif; color: #333; max-width: 650px; margin: auto; padding: 20px;">

            <div style="background: #0f172a; padding: 20px; border-radius: 8px; text-align: center;">
                <h2 style="color: #ffffff; margin: 0;">TechHyves — New Job Application</h2>
            </div>

            <div style="padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px; margin-top: 16px;">
                <p style="font-size: 15px;">A new job application has been submitted. Here are the details:</p>

                <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px; font-weight: bold; width: 140px;">Position</td>
                        <td style="padding: 10px;">{instance.position}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9; background: #f8fafc;">
                        <td style="padding: 10px; font-weight: bold;">Name</td>
                        <td style="padding: 10px;">{instance.name}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px; font-weight: bold;">Email</td>
                        <td style="padding: 10px;">
                            <a href="mailto:{instance.email}" style="color: #2563eb;">{instance.email}</a>
                        </td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9; background: #f8fafc;">
                        <td style="padding: 10px; font-weight: bold;">Phone</td>
                        <td style="padding: 10px;">{instance.phone}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px; font-weight: bold;">LinkedIn</td>
                        <td style="padding: 10px;">
                            {"<a href='" + instance.linkedin + "' style='color:#2563eb;'>" + instance.linkedin + "</a>" if instance.linkedin else "N/A"}
                        </td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9; background: #f8fafc;">
                        <td style="padding: 10px; font-weight: bold;">Portfolio</td>
                        <td style="padding: 10px;">
                            {"<a href='" + instance.portfolio + "' style='color:#2563eb;'>" + instance.portfolio + "</a>" if instance.portfolio else "N/A"}
                        </td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px; font-weight: bold;">Applied At</td>
                        <td style="padding: 10px;">{applied_at_pk.strftime("%d %B %Y, %I:%M %p")} PKT</td>
                    </tr>
                </table>

                <!-- COVER LETTER -->
                <div style="margin-top: 20px;">
                    <p style="font-weight: bold; margin-bottom: 6px;">Cover Letter:</p>
                    <div style="background: #f8fafc; padding: 14px; border-left: 4px solid #2563eb; border-radius: 4px; font-size: 14px; line-height: 1.6;">
                        {instance.cover_letter if instance.cover_letter else "No cover letter provided."}
                    </div>
                </div>

                <!-- RESUME -->
                <div style="margin-top: 20px;">
                    <p style="font-weight: bold; margin-bottom: 6px;">Resume:</p>
                    {
                        f'<a href="{resume_url}" style="display:inline-block; padding: 10px 20px; background:#2563eb; color:#fff; border-radius:6px; text-decoration:none; font-size:14px;">📄 Download Resume</a>'
                        if resume_url else
                        '<p style="color:#94a3b8;">No resume uploaded.</p>'
                    }
                </div>
            </div>

            <div style="text-align: center; margin-top: 16px; font-size: 12px; color: #94a3b8;">
                This is an automated email from TechHyves System.
            </div>

        </body>
        </html>
        """

        # ✅ Plain text fallback — also using PKT
        plain_message = f"""
        New Job Application — {instance.position}

        Name:       {instance.name}
        Email:      {instance.email}
        Phone:      {instance.phone}
        Position:   {instance.position}
        LinkedIn:   {instance.linkedin or 'N/A'}
        Portfolio:  {instance.portfolio or 'N/A'}
        Applied At: {applied_at_pk.strftime("%d %B %Y, %I:%M %p")} PKT

        Cover Letter:
        {instance.cover_letter or 'No cover letter provided.'}

        Resume: {resume_url or 'No resume uploaded.'}

        Regards,
        ORVEXLIAN System
        """

        subject = f"New Job Application: {instance.position}"
        recipient_list = ['hr@techhyves.com']

        try:
            email = EmailMultiAlternatives(
                subject=subject,
                body=plain_message,
                from_email=settings.DEFAULT_FROM_EMAIL,
                to=recipient_list,
            )
            email.attach_alternative(html_message, "text/html")
            email.send(fail_silently=False)
            print("✅ Email sent successfully!")
        except Exception as e:
            print(f"❌ Email failed to send: {e}")


# =========================
# REGISTER API
# =========================
User = get_user_model()

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer