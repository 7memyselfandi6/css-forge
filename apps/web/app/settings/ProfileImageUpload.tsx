'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { uploadProfileImage } from '@/app/actions/cloudinary';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function ProfileImageUpload() {
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    const formData = new FormData(event.currentTarget);
    const result = await uploadProfileImage(formData);
    if (result.success) {
      toast.success('Profile image updated successfully!');
      window.location.reload();
    } else {
      toast.error(result.error);
    }
    setIsLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">Upload new profile image</label>
        <Input name="image" type="file" accept="image/*" required className="bg-slate-950 border-slate-800 rounded-xl h-12 px-4" />
      </div>
      <Button variant="primary" type="submit" disabled={isLoading} className="w-full h-12 rounded-xl glow font-bold text-lg">
        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Upload Image'}
      </Button>
    </form>
  );
}
