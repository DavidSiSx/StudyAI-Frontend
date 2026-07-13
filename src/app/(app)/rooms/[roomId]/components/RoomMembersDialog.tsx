'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, Plus, Loader2, CheckCircle2 } from 'lucide-react';
import { addRoomMemberAction } from '@/actions/room.actions';
import { motion, AnimatePresence } from 'framer-motion';

export function RoomMembersDialog({ roomId, members }: { roomId: string, members: Record<string, unknown>[] }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('COLLABORATOR');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setIsLoading(true);
    setError('');
    setSuccess('');
    
    try {
      await addRoomMemberAction(roomId, email.trim(), role);
      setSuccess('Miembro invitado exitosamente.');
      setEmail('');
      // In a real app, we would invalidate the react-query cache here to refresh the members list immediately
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocurrió un error al invitar.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="w-full sm:w-auto rounded-2xl px-6 py-6 font-semibold shadow-lg bg-primary hover:bg-primary/90 hover:scale-[1.02] transition-all duration-300 text-primary-foreground" />
        }
      >
        <Users className="mr-2 h-5 w-5" />
        Miembros
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-lg bg-[var(--color-brand-white)]/80 dark:bg-black/60 border border-[var(--color-brand-white)]/50 dark:border-white/10 rounded-[2.5rem] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_25px_50px_-12px_rgba(40,107,51,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-3xl overflow-hidden">
        
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-accent/20 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10">
          <DialogHeader className="mb-6 text-center sm:text-left">
            <DialogTitle className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
              <Users className="h-7 w-7 text-primary" />
              Equipo de la Sala
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-8">
            <form onSubmit={handleInvite} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <h4 className="text-[15px] font-bold text-foreground/80">Invitar a un nuevo estudiante</h4>
                <p className="text-xs font-medium text-muted-foreground mb-2">Ingresa el correo de un usuario ya registrado para darle acceso a estos documentos.</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Input
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-14 pl-4 pr-4 bg-[var(--color-brand-white)]/50 dark:bg-black/40 border-[var(--color-brand-white)]/40 dark:border-white/10 focus-visible:ring-primary/50 focus-visible:border-primary rounded-2xl w-full text-[15px] shadow-inner"
                    required
                  />
                </div>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="h-14 rounded-2xl border border-[var(--color-brand-white)]/40 dark:border-white/10 bg-[var(--color-brand-white)]/50 dark:bg-black/40 px-4 text-[15px] font-medium outline-none focus:ring-2 focus:ring-primary/50 shadow-inner"
                >
                  <option value="COLLABORATOR">Colaborador</option>
                  <option value="READER">Lector</option>
                </select>
              </div>
              
              <AnimatePresence mode="wait">
                {error && (
                  <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-sm text-red-500 font-semibold px-1">
                    {error}
                  </motion.p>
                )}
                {success && (
                  <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-sm text-emerald-500 font-semibold px-1 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" /> {success}
                  </motion.p>
                )}
              </AnimatePresence>
              
              <Button type="submit" disabled={isLoading || !email.trim()} className="w-full h-14 rounded-2xl text-[15px] font-bold shadow-lg hover:scale-[1.02] transition-transform">
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Plus className="h-5 w-5 mr-2" />}
                Enviar Invitación
              </Button>
            </form>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-brand-white)]/80 dark:via-white/10 to-transparent" />

            <div className="flex flex-col gap-3">
              <h4 className="text-[15px] font-bold text-foreground/80 flex items-center gap-2">
                Participantes Activos 
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">{members?.length || 0}</span>
              </h4>
              <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                {members?.map((m: Record<string, unknown>, index: number) => {
                  const user = m.user as Record<string, unknown> | undefined;
                  return (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    key={(user?.id as string) || `member-${index}`} 
                    className="group flex items-center justify-between p-4 rounded-2xl bg-[var(--color-brand-white)]/60 dark:bg-white/5 border border-[var(--color-brand-white)]/40 dark:border-white/5 hover:bg-[var(--color-brand-white)]/80 dark:hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-primary text-primary-foreground font-bold shadow-sm">
                        {((user?.name as string) || 'U')[0].toUpperCase()}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm text-foreground">{(user?.name as string) || 'Usuario'}</span>
                        <span className="text-xs font-medium text-muted-foreground">{(user?.email as string) || ''}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1.5 bg-[var(--color-brand-white)]/80 dark:bg-black/40 text-primary/80 dark:text-primary rounded-full shadow-sm">
                      {m.role === 'OWNER' ? 'Propietario' : m.role === 'COLLABORATOR' ? 'Colaborador' : 'Lector'}
                    </span>
                  </motion.div>
                )})}
                
                {(!members || members.length === 0) && (
                  <div className="text-center py-6 text-sm font-medium text-muted-foreground bg-[var(--color-brand-white)]/30 dark:bg-white/5 rounded-2xl border border-dashed border-[var(--color-brand-white)]/40 dark:border-white/10">
                    Aún no hay participantes
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
