import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff, Loader2, CheckCircle } from 'lucide-react';
import indusLogo from '@/assets/indus-logo.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await login(email, password);

      if (result.success) {
        toast({
          title: 'Login Successful',
          description: 'Welcome to Indus Hospital Portal',
        });
        navigate('/dashboard');
      } else {
        toast({
          title: 'Login Failed',
          description: result.error || 'Invalid credentials',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-background">
  
      {/* LEFT PANEL – BRANDING */}
      <div className="hidden lg:flex items-center justify-center relative overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-hover opacity-90" />
  
        {/* Glow Effects */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 blur-2xl rounded-full" />
  
        <div className="relative z-10 max-w-lg px-12 text-white space-y-6">
          <img
            src={indusLogo}
            className="h-20 mx-auto mb-6 filter brightness-0 invert"
          />
  
          <h1 className="text-4xl font-bold leading-tight">
            Smart Appointment & Consultancy System
          </h1>
  
          <p className="text-white/90 text-lg">
            Efficient, secure and intelligent healthcare management.
          </p>
  
          <div className="space-y-4 pt-4">
            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-white" />
              <span>Real-time appointment tracking & management</span>
            </div>
            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-white" />
              <span>Secure patient records & medical history</span>
            </div>
            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-white" />
              <span>Online & in-person consultations</span>
            </div>
          </div>
        </div>
      </div>
  
      {/* RIGHT PANEL – LOGIN FORM */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-card shadow-xl rounded-xl p-10 border space-y-8 animate-fade-in">
  
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Welcome Back</h2>
            <p className="text-muted-foreground mt-1">Sign in to continue</p>
          </div>
  
          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">
  
            {/* EMAIL */}
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input
                type="email"
                placeholder="doctor@indus.hospital"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12"
                required
              />
            </div>
  
            {/* PASSWORD */}
            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pr-12"
                  required
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                </button>
              </div>
            </div>
  
            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={rememberMe}
                  onCheckedChange={val => setRememberMe(val as boolean)}
                />
                <span className="text-sm text-foreground">Remember me</span>
              </div>
              <button className="text-sm text-primary hover:underline" type="button">
                Forgot password?
              </button>
            </div>
  
            {/* LOGIN BUTTON */}
            <Button
              className="w-full h-12 text-white bg-primary hover:bg-primary-hover text-lg rounded-lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </Button>
  
            {/* Divider */}
            <div className="flex items-center">
              <div className="flex-1 border-t"></div>
              <span className="px-3 text-xs text-muted-foreground uppercase">
                or continue with
              </span>
              <div className="flex-1 border-t"></div>
            </div>
  
            {/* SSO */}
            <Button variant="outline" className="w-full h-12" disabled>
              Sign in with Hospital SSO
            </Button>
  
          </form>
  
          <div className="text-center text-sm text-muted-foreground">
            <p>Demo Credentials:</p>
            <p className="font-mono text-xs mt-1">
              ahmed.khan@indus.hospital / password123
            </p>
          </div>
  
        </div>
      </div>
  
    </div>
  );
}
  
export default Login;
