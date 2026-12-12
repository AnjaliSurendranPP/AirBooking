from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import RegisterSerializer
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import CustomTokenObtainPairSerializer
from rest_framework.permissions import IsAdminUser
from .models import User
from django.core.mail import send_mail



class RegisterView(APIView):
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            send_mail(
                subject='AirBooking Registration Successful',
                message=f"""
Hello {user.username},
Your AirBooking account has been registered successfully.
Your account is currently waiting for admin approval.
You will be able to log in once your account is approved.
Thank you,
AirBooking Team
                """,
                from_email=None,
                recipient_list=[user.email],
                fail_silently=False)
            return Response(
                {
                    'message': 'Registration successful. Waiting for admin approval.'
                },
                status=status.HTTP_201_CREATED)
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST)
class LoginView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer
class PendingUsersView(APIView):
    permission_classes = [IsAdminUser]
    def get(self, request):
        users = User.objects.filter(
            approval_status='pending')
        data = []
        for user in users:
            data.append({
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'approval_status': user.approval_status
            })
        return Response(data)

class UserApprovalView(APIView):

    permission_classes = [IsAdminUser]
    def post(self, request, id):
        try:
            user = User.objects.get(id=id)
        except User.DoesNotExist:
            return Response(
                {'error': 'User not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        approval_status = request.data.get('approval_status')
        if approval_status not in ['approved', 'rejected']:
            return Response(
                {'error': 'Invalid approval status'},
                status=status.HTTP_400_BAD_REQUEST
            )
        user.approval_status = approval_status
        user.save()
        return Response({
            'message': f'User {approval_status} successfully',
            'username': user.username,
            'approval_status': user.approval_status
        })



class UserApprovalView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, id):
        try:
            user = User.objects.get(id=id)
        except User.DoesNotExist:
            return Response(
                {'error': 'User not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        approval_status = request.data.get('approval_status')

        if approval_status not in ['approved', 'rejected']:
            return Response(
                {'error': 'Invalid approval status'},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.approval_status = approval_status
        user.save()

        if approval_status == 'approved':
            subject = 'AirBooking Account Approved'
            message = f"""
Hello {user.username},

Your AirBooking account has been approved!

You can now log in and book your flights.

Thank you,
AirBooking Team
"""
        else:
            subject = 'AirBooking Account Update'
            message = f"""
Hello {user.username},

Your AirBooking account registration has been rejected.

Please contact our support team if you have questions.

AirBooking Team
"""

        send_mail(
            subject,
            message,
            None,
            [user.email],
            fail_silently=False
        )

        return Response({
            'message': f'User {approval_status} successfully',
            'username': user.username,
            'approval_status': user.approval_status
        })
