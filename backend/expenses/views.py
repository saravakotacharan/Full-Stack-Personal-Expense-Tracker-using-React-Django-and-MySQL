
from decimal import Decimal

from django.db.models import Sum
from django.contrib.auth.models import User
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.utils.encoding import force_bytes, force_str
from django.utils.http import (
    urlsafe_base64_encode,
    urlsafe_base64_decode
)

from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Transaction
from .serializers import TransactionSerializer, RegisterSerializer


class TransactionViewSet(viewsets.ModelViewSet):

    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Transaction.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class DashboardSummaryView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        transactions = Transaction.objects.filter(
            user=request.user
        )

        total_income = transactions.filter(
            transaction_type='income'
        ).aggregate(total=Sum('amount'))['total'] or Decimal('0.00')

        total_expenses = transactions.filter(
            transaction_type='expense'
        ).aggregate(total=Sum('amount'))['total'] or Decimal('0.00')

        balance = total_income - total_expenses

        return Response({
            'total_income': str(total_income),
            'total_expenses': str(total_expenses),
            'balance': str(balance)
        })


class RegisterView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response(
                {
                    'message': 'User registered successfully',
                    'user': serializer.data
                },
                status=201
            )

        return Response(serializer.errors, status=400)


class ForgotPasswordView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        email = request.data.get('email', '').strip()

        if not email:
            return Response(
                {'error': 'Email address is required.'},
                status=400
            )

        user = User.objects.filter(
            email__iexact=email
        ).first()

        if user:
            uid = urlsafe_base64_encode(force_bytes(user.pk))
            token = default_token_generator.make_token(user)

            reset_link = (
                f'http://localhost:5173/reset-password'
                f'?uid={uid}&token={token}'
            )

            send_mail(
                'Expense Tracker - Password Reset',
                f'Click this link to reset your password:\n\n{reset_link}',
                None,
                [user.email],
                fail_silently=False,
            )

        return Response({
            'message': (
                'If an account exists with this email, '
                'a password reset link has been sent.'
            )
        })


class ResetPasswordView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        uid = request.data.get('uid')
        token = request.data.get('token')
        new_password = request.data.get('new_password')

        if not uid or not token or not new_password:
            return Response(
                {'error': 'All fields are required.'},
                status=400
            )

        if len(new_password) < 8:
            return Response(
                {'error': 'Password must contain at least 8 characters.'},
                status=400
            )

        try:
            user_id = force_str(urlsafe_base64_decode(uid))
            user = User.objects.get(pk=user_id)

        except (ValueError, TypeError, OverflowError, User.DoesNotExist):
            return Response(
                {'error': 'Invalid password reset link.'},
                status=400
            )

        if not default_token_generator.check_token(user, token):
            return Response(
                {'error': 'Invalid or expired password reset link.'},
                status=400
            )

        user.set_password(new_password)
        user.save()

        return Response({
            'message': 'Password reset successfully. You can now log in.'
        })
