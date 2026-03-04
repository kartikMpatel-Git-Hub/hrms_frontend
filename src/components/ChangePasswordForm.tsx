import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState, type ChangeEvent } from "react"
import { useNavigate } from "react-router-dom"
import { Alert, AlertDescription, AlertTitle } from "./ui/alert"
import { InfoIcon, CheckCircle2 } from "lucide-react"
import { ChangePasswordService } from "@/api/AuthenticationService"

export function ChangePasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const [formData, setFormData] = useState({ email: '', currentPassword: '', newPassword: '', confirmPassword: '' });
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const isValidEmail = (email: string): boolean => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(email)) return false;
    const parts = email.split('@');
    if (parts.length !== 2) return false;
    const [localPart, domain] = parts;
    if (localPart.length > 64 || localPart.length === 0) return false;
    if (domain.length > 255 || domain.length === 0) return false;
    if (domain.startsWith('.') || domain.endsWith('.')) return false;
    if (domain.includes('..')) return false;
    if (localPart.startsWith('.') || localPart.endsWith('.')) return false;
    if (localPart.includes('..')) return false;
    return true;
  };

  const isValidForm = () => {
    const errs: string[] = [];
    if (!formData.email.trim()) {
      errs.push('Email is required.');
    } else if (!isValidEmail(formData.email.trim())) {
      errs.push('Please enter a valid email address.');
    }
    if (!formData.currentPassword.trim()) {
      errs.push('Current password is required.');
    }
    if (!formData.newPassword.trim()) {
      errs.push('New password is required.');
    } else if (formData.newPassword.length < 6) {
      errs.push('New password must be at least 6 characters.');
    }
    if (formData.newPassword !== formData.confirmPassword) {
      errs.push('New password and confirm password do not match.');
    }
    if (formData.currentPassword && formData.newPassword && formData.currentPassword === formData.newPassword) {
      errs.push('New password must be different from the current password.');
    }
    setFormErrors(errs);
    return errs.length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormErrors([]);
    setErrorMessage('');
    setSuccessMessage('');

    if (!isValidForm()) return;

    setIsLoading(true);
    try {
      await ChangePasswordService({
        email: formData.email.trim(),
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });
      setSuccessMessage('Password changed successfully. Redirecting to login...');
      setFormData({ email: '', currentPassword: '', newPassword: '', confirmPassword: '' });

      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (error: any) {
      const message = error?.error?.details || 'Failed to change password.';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex justify-center">
        <img src="/Logo.png" className="w-20" />
      </div>
      <Card className="p-4">
        <CardHeader>
          <CardTitle className="flex justify-center text-2xl font-bold">Change Password</CardTitle>
          <CardDescription>
            Enter your current password and choose a new one
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="example@roimaint.com"
                  required
                  onChange={handleChange}
                  value={formData.email}
                  disabled={isLoading}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="currentPassword">Current Password</FieldLabel>
                <Input
                  id="currentPassword"
                  type="password"
                  name="currentPassword"
                  required
                  onChange={handleChange}
                  value={formData.currentPassword}
                  disabled={isLoading}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
                <Input
                  id="newPassword"
                  type="password"
                  name="newPassword"
                  required
                  onChange={handleChange}
                  value={formData.newPassword}
                  disabled={isLoading}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="confirmPassword">Confirm New Password</FieldLabel>
                <Input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  required
                  onChange={handleChange}
                  value={formData.confirmPassword}
                  disabled={isLoading}
                />
              </Field>
              <Field>
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? 'Changing Password...' : 'Change Password'}
                </Button>
              </Field>
              <Field>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate('/')}
                  disabled={isLoading}
                >
                  Back to Login
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>

        {formErrors.length > 0 && (
          <Alert variant="destructive">
            <InfoIcon />
            <AlertTitle>Validation Error</AlertTitle>
            <AlertDescription>
              {formErrors.map((err, idx) => (
                <div key={idx}>{err}</div>
              ))}
            </AlertDescription>
          </Alert>
        )}

        {errorMessage && (
          <Alert variant="destructive">
            <InfoIcon />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}

        {successMessage && (
          <Alert className="border-green-500 bg-green-50">
            <CheckCircle2 className="text-green-600" />
            <AlertTitle className="text-green-800">Success</AlertTitle>
            <AlertDescription className="text-green-700">
              {successMessage}
            </AlertDescription>
          </Alert>
        )}
      </Card>
    </div>
  )
}
