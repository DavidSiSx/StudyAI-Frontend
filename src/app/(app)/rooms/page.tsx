'use client';

import { useState } from 'react';
import { Users, Search, Plus, FolderOpen } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getMyRoomsAction, createRoomAction, Room } from '@/actions/room.actions';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function RoomsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomDescription, setNewRoomDescription] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  
  const queryClient = useQueryClient();

  const { data: rooms = [], isLoading } = useQuery<Room[]>({
    queryKey: ['my_rooms'],
    queryFn: () => getMyRoomsAction(),
  });

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    
    setIsCreating(true);
    try {
      await createRoomAction(newRoomName, newRoomDescription);
      await queryClient.invalidateQueries({ queryKey: ['my_rooms'] });
      setIsCreateModalOpen(false);
      setNewRoomName('');
      setNewRoomDescription('');
    } catch (error) {
      console.error(error);
      alert('Error al crear la sala');
    } finally {
      setIsCreating(false);
    }
  };

  const filteredRooms = rooms.filter(room => 
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full min-h-[500px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-8 p-6 md:p-10 lg:p-12 w-full max-w-[1600px] mx-auto min-h-full"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Mis Salas de Estudio
          </h2>
          <p className="text-lg text-muted-foreground mt-2 font-medium">
            Espacios colaborativos para organizar tus documentos y estudiar con IA.
          </p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger render={
            <Button className="rounded-2xl px-6 py-6 font-semibold shadow-lg bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300" />
          }>
            <Plus className="mr-2 h-5 w-5" />
            Nueva Sala
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[2rem] bg-background/80 backdrop-blur-xl border-[var(--color-brand-white)]/20 shadow-2xl">
            <form onSubmit={handleCreateRoom}>
              <DialogHeader>
                <DialogTitle>Crear Nueva Sala</DialogTitle>
                <DialogDescription>
                  Dale un nombre y una descripción a tu espacio de estudio.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Nombre
                  </Label>
                  <Input
                    id="name"
                    value={newRoomName}
                    onChange={(e) => setNewRoomName(e.target.value)}
                    placeholder="Ej. IA Avanzada"
                    className="col-span-3 rounded-xl bg-background/50"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Descripción
                  </Label>
                  <Input
                    id="description"
                    value={newRoomDescription}
                    onChange={(e) => setNewRoomDescription(e.target.value)}
                    placeholder="Para estudiar redes neuronales..."
                    className="col-span-3 rounded-xl bg-background/50"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="rounded-xl"
                  disabled={isCreating}
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  className="rounded-xl bg-primary"
                  disabled={isCreating}
                >
                  {isCreating ? 'Creando...' : 'Crear Sala'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Buscador */}
      <motion.div variants={itemVariants} className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
        <Input 
          type="text" 
          placeholder="Buscar salas..." 
          className="pl-11 rounded-2xl h-12 bg-[var(--color-brand-white)]/40 dark:bg-white/5 border-[var(--color-brand-white)]/50 dark:border-white/10 backdrop-blur-xl focus-visible:ring-primary/50 text-base"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </motion.div>

      {/* Grid de Salas */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRooms.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-center bg-white/30 dark:bg-white/5 rounded-3xl border border-dashed border-primary/20 backdrop-blur-md">
            <FolderOpen className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <p className="text-xl font-bold text-foreground">No encontramos ninguna sala</p>
            <p className="text-base text-muted-foreground mt-2 max-w-sm">Crea una nueva sala o pide que te inviten a una existente para comenzar a colaborar.</p>
          </div>
        ) : (
          filteredRooms.map((room) => (
            <Link key={room.id} href={`/rooms/${room.id}`}>
              <Card className="group h-full flex flex-col rounded-[2rem] bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_15px_35px_-15px_rgba(40,107,51,0.05)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/20 dark:border-white/10 backdrop-blur-xl transition-all duration-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_25px_50px_-20px_rgba(40,107,51,0.1)] dark:hover:bg-white/5 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-bold line-clamp-1 group-hover:text-primary transition-colors">
                    {room.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-2 mt-2 text-sm text-muted-foreground font-medium">
                    {room.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  {/* Detalles extras o tags podrían ir aquí */}
                </CardContent>
                <CardFooter className="pt-4 border-t border-[var(--color-brand-white)]/30 dark:border-white/5 flex justify-between items-center text-sm font-semibold text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4" />
                    <span>{room.membersCount}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FolderOpen className="h-4 w-4" />
                    <span>{room.documentsCount} docs</span>
                  </div>
                </CardFooter>
              </Card>
            </Link>
          ))
        )}
      </motion.div>
    </motion.div>
  );
}
