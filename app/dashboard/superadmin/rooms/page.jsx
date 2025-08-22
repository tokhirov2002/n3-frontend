"use client"
import { useState, useEffect } from "react"
import DashboardLayout from "../../../../components/layout/DashboardLayout"
import SuperAdminNavigation from "../../../../components/navigation/SuperAdminNavigation"
import ProtectedRoute from "../../../../components/auth/ProtectedRoute"
import { useAuth } from "../../../../contexts/AuthContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Input } from "../../../../components/ui/input"
import { Label } from "../../../../components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../components/ui/dialog"
import { Badge } from "../../../../components/ui/badge"
import { Plus, Search, Edit, Trash2, Building, Users } from "lucide-react"

const RoomsPage = () => {
  const { apiCall } = useAuth()
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingRoom, setEditingRoom] = useState(null)

  const [newRoom, setNewRoom] = useState({
    name: "",
    capacity: "",
    location: "",
    is_active: true,
  })

  useEffect(() => {
    fetchRooms()
  }, [])

  const fetchRooms = async () => {
    try {
      const response = await apiCall("/rooms/")
      if (response.ok) {
        const data = await response.json()
        setRooms(data.results || data)
      }
    } catch (error) {
      console.error("Error fetching rooms:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddRoom = async (e) => {
    e.preventDefault()
    try {
      const response = await apiCall("/rooms/", {
        method: "POST",
        body: JSON.stringify({
          ...newRoom,
          capacity: Number.parseInt(newRoom.capacity),
        }),
      })

      if (response.ok) {
        await fetchRooms()
        setIsAddDialogOpen(false)
        setNewRoom({
          name: "",
          capacity: "",
          location: "",
          is_active: true,
        })
      }
    } catch (error) {
      console.error("Error adding room:", error)
    }
  }

  const handleUpdateRoom = async (id, updates) => {
    try {
      const response = await apiCall(`/rooms/${id}/`, {
        method: "PATCH",
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        await fetchRooms()
        setEditingRoom(null)
      }
    } catch (error) {
      console.error("Error updating room:", error)
    }
  }

  const handleDeleteRoom = async (id) => {
    if (confirm("Haqiqatan ham bu xonani o'chirmoqchimisiz?")) {
      try {
        const response = await apiCall(`/rooms/${id}/`, {
          method: "DELETE",
        })

        if (response.ok) {
          await fetchRooms()
        }
      } catch (error) {
        console.error("Error deleting room:", error)
      }
    }
  }

  const filteredRooms = rooms.filter(
    (room) =>
      room.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      room.location?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["superadmin"]}>
        <DashboardLayout navigation={<SuperAdminNavigation />} title="Xonalar">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute allowedRoles={["superadmin"]}>
      <DashboardLayout navigation={<SuperAdminNavigation />} title="Xonalar boshqaruvi">
        <div className="space-y-6">
          {/* Header with actions */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Xonalar</h2>
              <p className="text-muted-foreground">Dars xonalarini boshqaring</p>
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Yangi xona
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Yangi xona qo'shish</DialogTitle>
                  <DialogDescription>Yangi xona ma'lumotlarini kiriting</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddRoom} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Xona nomi</Label>
                    <Input
                      id="name"
                      value={newRoom.name}
                      onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                      placeholder="101-xona"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="capacity">Sig'im (kishi)</Label>
                    <Input
                      id="capacity"
                      type="number"
                      value={newRoom.capacity}
                      onChange={(e) => setNewRoom({ ...newRoom, capacity: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="location">Joylashuv</Label>
                    <Input
                      id="location"
                      value={newRoom.location}
                      onChange={(e) => setNewRoom({ ...newRoom, location: e.target.value })}
                      placeholder="1-qavat, chap tomon"
                    />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Bekor qilish
                    </Button>
                    <Button type="submit">Qo'shish</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Xona qidirish..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => (
              <Card key={room.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Building className="h-8 w-8 text-primary" />
                    <Badge variant={room.is_active ? "default" : "secondary"}>
                      {room.is_active ? "Aktiv" : "Faolsiz"}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{room.name}</CardTitle>
                  <CardDescription>{room.location || "Joylashuv ko'rsatilmagan"}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2 mb-4">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Sig'im: {room.capacity} kishi</span>
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUpdateRoom(room.id, { is_active: !room.is_active })}
                    >
                      {room.is_active ? "Faolsizlashtirish" : "Faollashtirish"}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setEditingRoom(room)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDeleteRoom(room.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredRooms.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Hech qanday xona topilmadi</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

export default RoomsPage
