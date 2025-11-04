import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Leaf, TrendingUp, Recycle, TreePine, Award } from "lucide-react"

export default async function SustainabilityPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: customer } = await supabase.from("customers").select("id").eq("user_id", user!.id).single()

  const { data: collections } = await supabase
    .from("collections")
    .select("*")
    .eq("customer_id", customer!.id)
    .eq("status", "completed")

  // Calculate sustainability metrics
  const totalWaste = collections?.reduce((sum, col) => sum + (Number(col.weight_kg) || 0), 0) || 0
  const recycledWaste = totalWaste * 0.65 // Assuming 65% recycling rate
  const co2Saved = totalWaste * 0.5 // Rough estimate: 0.5 kg CO2 per kg waste
  const treeEquivalent = Math.floor(co2Saved / 20) // 1 tree absorbs ~20kg CO2/year

  const sustainabilityScore = Math.min(Math.floor((recycledWaste / (totalWaste || 1)) * 100), 100)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Sustainability Dashboard</h1>
        <p className="text-muted-foreground mt-1">Track your environmental impact and achievements</p>
      </div>

      {/* Sustainability Score */}
      <Card className="border-primary">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold">Sustainability Score</h3>
              <p className="text-muted-foreground">Your overall environmental performance</p>
            </div>
            <div className="bg-primary/10 p-4 rounded-full">
              <Leaf className="h-8 w-8 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-4xl font-bold text-primary">{sustainabilityScore}%</span>
              <span className="text-sm text-success flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                +5% this month
              </span>
            </div>
            <Progress value={sustainabilityScore} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* Impact Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Recycle className="h-4 w-4" />
              Total Waste Collected
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalWaste.toFixed(1)} kg</div>
            <p className="text-xs text-muted-foreground mt-1">Since you joined</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Leaf className="h-4 w-4" />
              Waste Recycled
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{recycledWaste.toFixed(1)} kg</div>
            <p className="text-xs text-muted-foreground mt-1">65% recycling rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TreePine className="h-4 w-4" />
              CO₂ Saved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{co2Saved.toFixed(1)} kg</div>
            <p className="text-xs text-muted-foreground mt-1">Carbon offset</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Award className="h-4 w-4" />
              Tree Equivalent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">{treeEquivalent}</div>
            <p className="text-xs text-muted-foreground mt-1">Trees planted equivalent</p>
          </CardContent>
        </Card>
      </div>

      {/* Waste Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Waste Segregation Breakdown</CardTitle>
          <CardDescription>How you're sorting your waste</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-sm font-medium">Organic Waste (Green Bin)</span>
              </div>
              <span className="text-sm font-bold">40%</span>
            </div>
            <Progress value={40} className="h-2" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-sm font-medium">Recyclables (Blue Bin)</span>
              </div>
              <span className="text-sm font-bold">35%</span>
            </div>
            <Progress value={35} className="h-2" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="text-sm font-medium">General Waste (Yellow Bin)</span>
              </div>
              <span className="text-sm font-bold">25%</span>
            </div>
            <Progress value={25} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
          <CardDescription>Your sustainability milestones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3 p-4 border rounded-lg bg-primary/5">
              <div className="bg-primary p-3 rounded-full">
                <Award className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold">Eco Warrior</p>
                <p className="text-xs text-muted-foreground">100+ kg recycled</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 border rounded-lg bg-green-500/5">
              <div className="bg-green-500 p-3 rounded-full">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-semibold">Green Champion</p>
                <p className="text-xs text-muted-foreground">3 months consistent</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 border rounded-lg bg-blue-500/5">
              <div className="bg-blue-500 p-3 rounded-full">
                <Recycle className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-semibold">Recycling Pro</p>
                <p className="text-xs text-muted-foreground">65% recycling rate</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
