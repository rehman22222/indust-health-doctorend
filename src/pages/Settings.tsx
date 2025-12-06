import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings as SettingsIcon } from 'lucide-react';

const Settings = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">System Settings</h1>
        <p className="text-muted-foreground mt-1">Configure system preferences and parameters</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-20">
            <SettingsIcon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-xl font-semibold text-foreground mb-2">Settings Panel</p>
            <p className="text-muted-foreground">System configuration options will appear here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
