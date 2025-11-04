"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Camera, Upload, Target, Dumbbell, Apple, Calendar, User, Activity, Home, Building2, Zap } from "lucide-react"
import { toast } from "sonner"

interface UserData {
  name: string
  age: string
  height: string
  currentWeight: string
  targetWeight: string
  goal: string
  workoutPreference: string
  dietaryRestrictions: string
  activityLevel: string
  bodyPhoto?: File
}

interface WorkoutPlan {
  type: string
  location: string
  exercises: Array<{
    name: string
    sets: string
    reps: string
    rest: string
  }>
}

interface MealPlan {
  day: string
  meal: string
  time: string
  foods: string[]
  calories: number
  macros: {
    protein: number
    carbs: number
    fat: number
  }
}

export default function FitnessAI() {
  const [step, setStep] = useState(1)
  const [userData, setUserData] = useState<UserData>({
    name: "",
    age: "",
    height: "",
    currentWeight: "",
    targetWeight: "",
    goal: "",
    workoutPreference: "",
    dietaryRestrictions: "",
    activityLevel: ""
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan[]>([])
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([])
  const [photoPreview, setPhotoPreview] = useState<string>("")

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUserData(prev => ({ ...prev, bodyPhoto: file }))
      const reader = new FileReader()
      reader.onload = (e) => {
        setPhotoPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
      toast.success("Foto carregada com sucesso!")
    }
  }

  const generatePlans = async () => {
    setIsGenerating(true)
    
    // Simular geração com IA (em produção, conectaria com OpenAI)
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Gerar 3 tipos de fichas de treino (sem dias da semana)
    const workoutPlans: WorkoutPlan[] = [
      // FICHA 1 - ACADEMIA
      {
        type: "Peito, Ombros e Tríceps",
        location: "Academia",
        exercises: [
          { name: "Supino Reto com Barra", sets: "4", reps: "8-12", rest: "90s" },
          { name: "Supino Inclinado com Halteres", sets: "3", reps: "10-12", rest: "90s" },
          { name: "Crucifixo Inclinado", sets: "3", reps: "12-15", rest: "60s" },
          { name: "Desenvolvimento com Halteres", sets: "4", reps: "8-12", rest: "90s" },
          { name: "Elevação Lateral", sets: "3", reps: "12-15", rest: "60s" },
          { name: "Tríceps Testa", sets: "3", reps: "10-12", rest: "60s" },
          { name: "Tríceps na Polia", sets: "3", reps: "12-15", rest: "60s" }
        ]
      },
      {
        type: "Costas e Bíceps",
        location: "Academia",
        exercises: [
          { name: "Puxada Frontal", sets: "4", reps: "8-12", rest: "90s" },
          { name: "Remada Curvada", sets: "4", reps: "8-12", rest: "90s" },
          { name: "Remada Unilateral", sets: "3", reps: "12/lado", rest: "60s" },
          { name: "Pulldown", sets: "3", reps: "10-12", rest: "60s" },
          { name: "Rosca Direta com Barra", sets: "3", reps: "10-12", rest: "60s" },
          { name: "Rosca Martelo", sets: "3", reps: "12-15", rest: "60s" },
          { name: "Rosca Concentrada", sets: "3", reps: "12-15", rest: "60s" }
        ]
      },
      {
        type: "Pernas e Glúteos",
        location: "Academia",
        exercises: [
          { name: "Agachamento Livre", sets: "4", reps: "8-12", rest: "120s" },
          { name: "Leg Press 45°", sets: "4", reps: "12-15", rest: "90s" },
          { name: "Cadeira Extensora", sets: "3", reps: "12-15", rest: "60s" },
          { name: "Mesa Flexora", sets: "3", reps: "12-15", rest: "60s" },
          { name: "Stiff com Halteres", sets: "3", reps: "10-12", rest: "90s" },
          { name: "Panturrilha no Smith", sets: "4", reps: "15-20", rest: "60s" },
          { name: "Abdução na Máquina", sets: "3", reps: "15-20", rest: "60s" }
        ]
      },
      // FICHA 2 - CASA
      {
        type: "Treino Funcional Upper",
        location: "Casa",
        exercises: [
          { name: "Flexões Tradicionais", sets: "4", reps: "10-15", rest: "60s" },
          { name: "Flexões Diamante", sets: "3", reps: "8-12", rest: "60s" },
          { name: "Flexões Inclinadas (pés elevados)", sets: "3", reps: "8-12", rest: "60s" },
          { name: "Mergulhos na Cadeira", sets: "3", reps: "10-15", rest: "60s" },
          { name: "Pike Push-ups", sets: "3", reps: "8-12", rest: "60s" },
          { name: "Prancha", sets: "3", reps: "30-60s", rest: "60s" },
          { name: "Superman", sets: "3", reps: "15-20", rest: "60s" }
        ]
      },
      {
        type: "Cardio e Core",
        location: "Casa",
        exercises: [
          { name: "Burpees", sets: "4", reps: "8-12", rest: "90s" },
          { name: "Mountain Climbers", sets: "3", reps: "20/lado", rest: "60s" },
          { name: "Jumping Jacks", sets: "3", reps: "30s", rest: "60s" },
          { name: "High Knees", sets: "3", reps: "30s", rest: "60s" },
          { name: "Prancha Lateral", sets: "3", reps: "30s/lado", rest: "60s" },
          { name: "Bicycle Crunches", sets: "3", reps: "20/lado", rest: "60s" },
          { name: "Russian Twists", sets: "3", reps: "20/lado", rest: "60s" }
        ]
      },
      {
        type: "Lower Body",
        location: "Casa",
        exercises: [
          { name: "Agachamento Livre", sets: "4", reps: "15-20", rest: "60s" },
          { name: "Agachamento Sumo", sets: "3", reps: "15-20", rest: "60s" },
          { name: "Lunges", sets: "3", reps: "12/perna", rest: "60s" },
          { name: "Agachamento Búlgaro", sets: "3", reps: "10/perna", rest: "60s" },
          { name: "Ponte de Glúteo", sets: "4", reps: "15-20", rest: "60s" },
          { name: "Panturrilha em Pé", sets: "3", reps: "20-25", rest: "60s" },
          { name: "Wall Sit", sets: "3", reps: "30-45s", rest: "60s" }
        ]
      },
      // FICHA 3 - HÍBRIDA (CASA + ACADEMIA)
      {
        type: "Upper Body (Academia/Casa)",
        location: "Ambos",
        exercises: [
          { name: "Supino ou Flexões", sets: "4", reps: "8-15", rest: "90s" },
          { name: "Puxada ou Remada Invertida", sets: "4", reps: "8-12", rest: "90s" },
          { name: "Desenvolvimento ou Pike Push-ups", sets: "3", reps: "8-12", rest: "60s" },
          { name: "Rosca Direta ou Rosca com Galão", sets: "3", reps: "10-15", rest: "60s" },
          { name: "Tríceps Testa ou Mergulhos", sets: "3", reps: "10-15", rest: "60s" },
          { name: "Prancha", sets: "3", reps: "30-60s", rest: "60s" }
        ]
      },
      {
        type: "Lower Body + Cardio",
        location: "Ambos",
        exercises: [
          { name: "Agachamento (com ou sem peso)", sets: "4", reps: "12-20", rest: "90s" },
          { name: "Stiff ou Deadlift", sets: "3", reps: "10-15", rest: "90s" },
          { name: "Lunges", sets: "3", reps: "12/perna", rest: "60s" },
          { name: "Leg Press ou Agachamento Sumo", sets: "3", reps: "15-20", rest: "60s" },
          { name: "Burpees", sets: "3", reps: "8-12", rest: "90s" },
          { name: "Mountain Climbers", sets: "3", reps: "20/lado", rest: "60s" }
        ]
      },
      {
        type: "Full Body HIIT",
        location: "Ambos",
        exercises: [
          { name: "Circuito 1: Burpee + Flexão", sets: "3", reps: "45s", rest: "15s" },
          { name: "Circuito 2: Agachamento + Jump", sets: "3", reps: "45s", rest: "15s" },
          { name: "Circuito 3: Mountain Climber", sets: "3", reps: "45s", rest: "15s" },
          { name: "Circuito 4: Prancha + Up", sets: "3", reps: "45s", rest: "15s" },
          { name: "Descanso entre rounds", sets: "1", reps: "2min", rest: "120s" },
          { name: "Repetir circuito completo", sets: "3", reps: "rounds", rest: "120s" }
        ]
      }
    ]

    // Gerar 7 refeições diferentes baseadas no objetivo selecionado
    const generateMealPlanForGoal = (goal: string): MealPlan[] => {
      const baseMeals = [
        {
          day: "Dia 1",
          meal: "Café da Manhã",
          time: "07:00",
          foods: [],
          calories: 0,
          macros: { protein: 0, carbs: 0, fat: 0 }
        },
        {
          day: "Dia 1", 
          meal: "Lanche da Manhã",
          time: "10:00",
          foods: [],
          calories: 0,
          macros: { protein: 0, carbs: 0, fat: 0 }
        },
        {
          day: "Dia 1",
          meal: "Almoço", 
          time: "12:30",
          foods: [],
          calories: 0,
          macros: { protein: 0, carbs: 0, fat: 0 }
        },
        {
          day: "Dia 1",
          meal: "Lanche da Tarde",
          time: "15:30", 
          foods: [],
          calories: 0,
          macros: { protein: 0, carbs: 0, fat: 0 }
        },
        {
          day: "Dia 1",
          meal: "Jantar",
          time: "19:00",
          foods: [],
          calories: 0,
          macros: { protein: 0, carbs: 0, fat: 0 }
        },
        {
          day: "Dia 1",
          meal: "Ceia",
          time: "21:30",
          foods: [],
          calories: 0,
          macros: { protein: 0, carbs: 0, fat: 0 }
        }
      ]

      // Criar 7 dias de refeições baseadas no objetivo
      const mealPlans: MealPlan[] = []
      
      for (let day = 1; day <= 7; day++) {
        let dayMeals: MealPlan[] = []
        
        if (goal === "lose-weight") {
          dayMeals = [
            {
              day: `Dia ${day}`,
              meal: "Café da Manhã",
              time: "07:00",
              foods: day === 1 ? ["2 ovos mexidos", "1 fatia de pão integral", "1/2 abacate", "Café sem açúcar"] :
                     day === 2 ? ["Iogurte grego natural", "Frutas vermelhas", "1 colher de chia"] :
                     day === 3 ? ["Omelete de 2 ovos", "Espinafre refogado", "1 fatia de pão integral"] :
                     day === 4 ? ["Vitamina de proteína", "1/2 banana", "Leite de amêndoas"] :
                     day === 5 ? ["2 ovos cozidos", "Salada de tomate", "Café preto"] :
                     day === 6 ? ["Panqueca de aveia", "1 colher de mel", "Canela"] :
                     ["Smoothie verde", "Proteína vegetal", "1 maçã"],
              calories: day === 1 ? 380 : day === 2 ? 320 : day === 3 ? 350 : day === 4 ? 280 : day === 5 ? 300 : day === 6 ? 340 : 310,
              macros: { protein: 22, carbs: 25, fat: 18 }
            },
            {
              day: `Dia ${day}`,
              meal: "Lanche da Manhã",
              time: "10:00",
              foods: day === 1 ? ["1 iogurte grego natural", "1 colher de chia"] :
                     day === 2 ? ["10 amêndoas", "1 maçã pequena"] :
                     day === 3 ? ["Chá verde", "2 castanhas do Brasil"] :
                     day === 4 ? ["Iogurte natural", "Frutas vermelhas"] :
                     day === 5 ? ["1 pera", "5 nozes"] :
                     day === 6 ? ["Água de coco", "Mix de sementes"] :
                     ["Chá de hibisco", "1 banana pequena"],
              calories: day === 1 ? 150 : day === 2 ? 180 : day === 3 ? 80 : day === 4 ? 140 : day === 5 ? 160 : day === 6 ? 120 : 100,
              macros: { protein: 15, carbs: 8, fat: 6 }
            },
            {
              day: `Dia ${day}`,
              meal: "Almoço",
              time: "12:30",
              foods: day === 1 ? ["150g peito de frango grelhado", "Salada verde grande", "1 colher de azeite", "1 tomate"] :
                     day === 2 ? ["150g peixe grelhado", "Brócolis refogado", "Salada de folhas"] :
                     day === 3 ? ["150g carne magra", "Abobrinha refogada", "Salada mista"] :
                     day === 4 ? ["Omelete de 3 ovos", "Salada de rúcula", "Tomate cereja"] :
                     day === 5 ? ["150g salmão", "Aspargos grelhados", "Salada verde"] :
                     day === 6 ? ["150g peito de peru", "Couve-flor refogada", "Pepino"] :
                     ["150g tilápia", "Salada completa", "Azeite extra virgem"],
              calories: day === 1 ? 420 : day === 2 ? 450 : day === 3 ? 440 : day === 4 ? 380 : day === 5 ? 480 : day === 6 ? 400 : 460,
              macros: { protein: 35, carbs: 15, fat: 20 }
            },
            {
              day: `Dia ${day}`,
              meal: "Lanche da Tarde",
              time: "15:30",
              foods: day === 1 ? ["1 maçã", "10 amêndoas"] :
                     day === 2 ? ["Iogurte natural", "1 colher de linhaça"] :
                     day === 3 ? ["1 pera", "5 castanhas de caju"] :
                     day === 4 ? ["Chá verde", "2 quadradinhos de chocolate 70%"] :
                     day === 5 ? ["1 kiwi", "8 amendoins"] :
                     day === 6 ? ["Água com limão", "Mix de oleaginosas"] :
                     ["1 laranja", "6 amêndoas"],
              calories: day === 1 ? 180 : day === 2 ? 160 : day === 3 ? 170 : day === 4 ? 120 : day === 5 ? 150 : day === 6 ? 140 : 130,
              macros: { protein: 5, carbs: 20, fat: 10 }
            },
            {
              day: `Dia ${day}`,
              meal: "Jantar",
              time: "19:00",
              foods: day === 1 ? ["150g salmão grelhado", "Brócolis refogado", "Salada de folhas"] :
                     day === 2 ? ["150g frango grelhado", "Abobrinha no vapor", "Rúcula"] :
                     day === 3 ? ["150g peixe branco", "Couve refogada", "Tomate"] :
                     day === 4 ? ["Omelete de 2 ovos", "Espinafre", "Cogumelos"] :
                     day === 5 ? ["150g carne magra", "Berinjela grelhada", "Salada"] :
                     day === 6 ? ["150g peito de frango", "Vagem refogada", "Pepino"] :
                     ["150g salmão", "Couve-flor", "Salada verde"],
              calories: day === 1 ? 450 : day === 2 ? 420 : day === 3 ? 430 : day === 4 ? 320 : day === 5 ? 460 : day === 6 ? 410 : 440,
              macros: { protein: 35, carbs: 12, fat: 25 }
            },
            {
              day: `Dia ${day}`,
              meal: "Ceia",
              time: "21:30",
              foods: day === 1 ? ["1 xícara de chá de camomila", "2 castanhas do Brasil"] :
                     day === 2 ? ["Chá de erva-doce", "1 quadradinho chocolate 70%"] :
                     day === 3 ? ["Água morna com limão", "3 amêndoas"] :
                     day === 4 ? ["Chá de melissa", "2 nozes"] :
                     day === 5 ? ["Chá verde descafeinado", "1 castanha do Pará"] :
                     day === 6 ? ["Chá de hortelã", "2 damascos secos"] :
                     ["Chá de camomila", "1 quadrado chocolate amargo"],
              calories: day === 1 ? 80 : day === 2 ? 70 : day === 3 ? 60 : day === 4 ? 90 : day === 5 ? 50 : day === 6 ? 65 : 75,
              macros: { protein: 2, carbs: 2, fat: 8 }
            }
          ]
        } else if (goal === "gain-muscle") {
          dayMeals = [
            {
              day: `Dia ${day}`,
              meal: "Café da Manhã",
              time: "07:00",
              foods: day === 1 ? ["3 ovos mexidos", "2 fatias de pão integral", "1 banana", "1 copo de leite"] :
                     day === 2 ? ["Panqueca de aveia", "3 ovos", "Mel", "Frutas vermelhas"] :
                     day === 3 ? ["Vitamina de whey", "Aveia", "Banana", "Pasta de amendoim"] :
                     day === 4 ? ["4 ovos mexidos", "2 fatias de pão", "Abacate", "Leite"] :
                     day === 5 ? ["Omelete de 3 ovos", "Queijo", "Pão integral", "Suco natural"] :
                     day === 6 ? ["Mingau de aveia", "Whey protein", "Banana", "Mel"] :
                     ["Tapioca com ovos", "Queijo", "Presunto", "Vitamina"],
              calories: day === 1 ? 580 : day === 2 ? 620 : day === 3 ? 650 : day === 4 ? 600 : day === 5 ? 590 : day === 6 ? 640 : 610,
              macros: { protein: 30, carbs: 45, fat: 22 }
            },
            {
              day: `Dia ${day}`,
              meal: "Lanche da Manhã",
              time: "10:00",
              foods: day === 1 ? ["1 vitamina de whey protein", "1 banana", "1 colher de aveia"] :
                     day === 2 ? ["Iogurte grego", "Granola", "Mel", "Frutas"] :
                     day === 3 ? ["Sanduíche de peito de peru", "Queijo", "Pão integral"] :
                     day === 4 ? ["Shake de proteína", "Leite", "Aveia", "Morango"] :
                     day === 5 ? ["Mix de castanhas", "Banana", "Iogurte"] :
                     day === 6 ? ["Vitamina de frutas", "Whey", "Aveia"] :
                     ["Pão com pasta de amendoim", "Banana", "Mel"],
              calories: day === 1 ? 320 : day === 2 ? 350 : day === 3 ? 380 : day === 4 ? 340 : day === 5 ? 300 : day === 6 ? 360 : 330,
              macros: { protein: 25, carbs: 35, fat: 8 }
            },
            {
              day: `Dia ${day}`,
              meal: "Almoço",
              time: "12:30",
              foods: day === 1 ? ["200g peito de frango", "1,5 xícara de arroz integral", "Feijão", "Salada"] :
                     day === 2 ? ["200g carne vermelha", "Batata doce", "Brócolis", "Arroz"] :
                     day === 3 ? ["200g salmão", "Quinoa", "Legumes", "Salada verde"] :
                     day === 4 ? ["200g frango", "Macarrão integral", "Molho de tomate", "Salada"] :
                     day === 5 ? ["200g peixe", "Arroz", "Feijão", "Vegetais refogados"] :
                     day === 6 ? ["200g carne magra", "Batata", "Legumes", "Salada mista"] :
                     ["200g frango", "Arroz integral", "Lentilha", "Salada"],
              calories: day === 1 ? 720 : day === 2 ? 750 : day === 3 ? 680 : day === 4 ? 740 : day === 5 ? 700 : day === 6 ? 730 : 710,
              macros: { protein: 45, carbs: 65, fat: 18 }
            },
            {
              day: `Dia ${day}`,
              meal: "Pré-treino",
              time: "15:00",
              foods: day === 1 ? ["1 banana", "2 colheres de pasta de amendoim"] :
                     day === 2 ? ["Tapioca com mel", "Café"] :
                     day === 3 ? ["Aveia com banana", "Canela"] :
                     day === 4 ? ["Pão integral", "Geleia", "Café"] :
                     day === 5 ? ["Banana com aveia", "Mel"] :
                     day === 6 ? ["Batata doce pequena", "Canela"] :
                     ["Frutas secas", "Castanhas", "Café"],
              calories: day === 1 ? 280 : day === 2 ? 250 : day === 3 ? 220 : day === 4 ? 240 : day === 5 ? 200 : day === 6 ? 180 : 260,
              macros: { protein: 8, carbs: 25, fat: 16 }
            },
            {
              day: `Dia ${day}`,
              meal: "Pós-treino",
              time: "17:00",
              foods: day === 1 ? ["Whey protein", "1 banana", "200ml de leite"] :
                     day === 2 ? ["Shake de proteína", "Dextrose", "Água"] :
                     day === 3 ? ["Whey", "Aveia", "Leite", "Mel"] :
                     day === 4 ? ["Proteína", "Banana", "Leite de coco"] :
                     day === 5 ? ["Whey protein", "Frutas vermelhas", "Leite"] :
                     day === 6 ? ["Shake", "Banana", "Pasta de amendoim"] :
                     ["Whey", "Aveia", "Banana", "Leite"],
              calories: day === 1 ? 300 : day === 2 ? 280 : day === 3 ? 320 : day === 4 ? 290 : day === 5 ? 310 : day === 6 ? 340 : 330,
              macros: { protein: 30, carbs: 28, fat: 6 }
            },
            {
              day: `Dia ${day}`,
              meal: "Jantar",
              time: "19:30",
              foods: day === 1 ? ["200g carne vermelha magra", "Batata doce assada", "Legumes refogados"] :
                     day === 2 ? ["200g salmão", "Arroz integral", "Brócolis"] :
                     day === 3 ? ["200g frango", "Quinoa", "Aspargos", "Salada"] :
                     day === 4 ? ["200g peixe", "Batata", "Vagem", "Cenoura"] :
                     day === 5 ? ["200g carne", "Arroz", "Couve refogada"] :
                     day === 6 ? ["200g frango", "Batata doce", "Abobrinha"] :
                     ["200g salmão", "Quinoa", "Legumes grelhados"],
              calories: day === 1 ? 650 : day === 2 ? 680 : day === 3 ? 620 : day === 4 ? 640 : day === 5 ? 660 : day === 6 ? 630 : 670,
              macros: { protein: 40, carbs: 45, fat: 20 }
            },
            {
              day: `Dia ${day}`,
              meal: "Ceia",
              time: "22:00",
              foods: day === 1 ? ["200g iogurte grego", "1 colher de mel", "Nozes"] :
                     day === 2 ? ["Caseína", "Leite", "Pasta de amendoim"] :
                     day === 3 ? ["Iogurte", "Granola", "Frutas secas"] :
                     day === 4 ? ["Queijo cottage", "Mel", "Amêndoas"] :
                     day === 5 ? ["Leite morno", "Aveia", "Canela"] :
                     day === 6 ? ["Iogurte grego", "Chia", "Mel"] :
                     ["Caseína", "Banana", "Pasta de amendoim"],
              calories: day === 1 ? 280 : day === 2 ? 320 : day === 3 ? 260 : day === 4 ? 290 : day === 5 ? 240 : day === 6 ? 270 : 310,
              macros: { protein: 20, carbs: 18, fat: 15 }
            }
          ]
        } else {
          // Plano padrão para outros objetivos
          dayMeals = [
            {
              day: `Dia ${day}`,
              meal: "Café da Manhã",
              time: "07:00",
              foods: ["2 ovos", "1 fatia de pão integral", "Frutas", "Café"],
              calories: 400,
              macros: { protein: 20, carbs: 30, fat: 15 }
            },
            {
              day: `Dia ${day}`,
              meal: "Lanche da Manhã",
              time: "10:00",
              foods: ["Iogurte", "Frutas"],
              calories: 150,
              macros: { protein: 10, carbs: 15, fat: 5 }
            },
            {
              day: `Dia ${day}`,
              meal: "Almoço",
              time: "12:30",
              foods: ["Proteína", "Carboidrato", "Vegetais", "Salada"],
              calories: 500,
              macros: { protein: 30, carbs: 40, fat: 18 }
            },
            {
              day: `Dia ${day}`,
              meal: "Lanche da Tarde",
              time: "15:30",
              foods: ["Frutas", "Oleaginosas"],
              calories: 200,
              macros: { protein: 5, carbs: 20, fat: 12 }
            },
            {
              day: `Dia ${day}`,
              meal: "Jantar",
              time: "19:00",
              foods: ["Proteína magra", "Vegetais", "Salada"],
              calories: 450,
              macros: { protein: 35, carbs: 15, fat: 20 }
            },
            {
              day: `Dia ${day}`,
              meal: "Ceia",
              time: "21:30",
              foods: ["Chá", "Oleaginosas"],
              calories: 100,
              macros: { protein: 3, carbs: 5, fat: 8 }
            }
          ]
        }
        
        mealPlans.push(...dayMeals)
      }
      
      return mealPlans
    }

    const mealPlansData = generateMealPlanForGoal(userData.goal)

    setWorkoutPlan(workoutPlans)
    setMealPlans(mealPlansData)
    setIsGenerating(false)
    setStep(3)
    toast.success("Planos personalizados gerados com sucesso!")
  }

  // Agrupar refeições por dia
  const mealsByDay = mealPlans.reduce((acc, meal) => {
    if (!acc[meal.day]) {
      acc[meal.day] = []
    }
    acc[meal.day].push(meal)
    return acc
  }, {} as Record<string, MealPlan[]>)

  const days = Object.keys(mealsByDay)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            FitAI Coach
          </h1>
          <p className="text-gray-300">Seu personal trainer e nutricionista com inteligência artificial</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-300">Progresso</span>
            <span className="text-sm font-medium text-gray-300">{step}/3</span>
          </div>
          <Progress value={(step / 3) * 100} className="h-3 bg-gray-700" />
        </div>

        {/* Step 1: Photo Upload */}
        {step === 1 && (
          <Card className="mb-6 border-2 border-cyan-500/30 shadow-xl bg-gray-800/50 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-6 h-6" />
                Foto do Corpo
              </CardTitle>
              <CardDescription className="text-cyan-100">
                Envie uma foto do seu corpo para análise personalizada (opcional, mas recomendado)
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="relative border-3 border-dashed border-cyan-400/50 rounded-xl p-8 text-center hover:border-purple-400/70 transition-all duration-300 mb-6 bg-gradient-to-br from-cyan-900/20 to-purple-900/20">
                  {photoPreview ? (
                    <div className="space-y-4">
                      <img 
                        src={photoPreview} 
                        alt="Preview" 
                        className="max-w-xs mx-auto rounded-xl shadow-lg border-2 border-purple-400/50"
                      />
                      <p className="text-sm text-emerald-400 font-semibold">Foto carregada com sucesso!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-16 h-16 text-purple-400 mx-auto" />
                      <div>
                        <p className="text-lg font-bold text-gray-200">Clique para enviar uma foto</p>
                        <p className="text-sm text-purple-400">PNG, JPG até 10MB</p>
                      </div>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                </div>
                
                <div className="flex gap-4 relative z-20">
                  <Button 
                    onClick={() => setStep(2)} 
                    variant="outline" 
                    className="flex-1 relative z-20 pointer-events-auto border-2 border-purple-400/50 text-purple-300 hover:bg-purple-900/30 font-semibold bg-transparent"
                    type="button"
                  >
                    Pular Foto
                  </Button>
                  <Button 
                    onClick={() => setStep(2)} 
                    className="flex-1 relative z-20 pointer-events-auto bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 font-semibold"
                    disabled={!photoPreview}
                    type="button"
                  >
                    Continuar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: User Information */}
        {step === 2 && (
          <Card className="mb-6 border-2 border-purple-500/30 shadow-xl bg-gray-800/50 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <User className="w-6 h-6" />
                Suas Informações
              </CardTitle>
              <CardDescription className="text-purple-100">
                Preencha seus dados para um plano personalizado
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 bg-gradient-to-br from-purple-900/20 to-pink-900/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-200 font-semibold">Nome</Label>
                  <Input
                    id="name"
                    value={userData.name}
                    onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Seu nome"
                    className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200 placeholder:text-gray-400"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-gray-200 font-semibold">Idade</Label>
                  <Input
                    id="age"
                    type="number"
                    value={userData.age}
                    onChange={(e) => setUserData(prev => ({ ...prev, age: e.target.value }))}
                    placeholder="Anos"
                    className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200 placeholder:text-gray-400"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="height" className="text-gray-200 font-semibold">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={userData.height}
                    onChange={(e) => setUserData(prev => ({ ...prev, height: e.target.value }))}
                    placeholder="170"
                    className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200 placeholder:text-gray-400"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="currentWeight" className="text-gray-200 font-semibold">Peso Atual (kg)</Label>
                  <Input
                    id="currentWeight"
                    type="number"
                    value={userData.currentWeight}
                    onChange={(e) => setUserData(prev => ({ ...prev, currentWeight: e.target.value }))}
                    placeholder="70"
                    className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200 placeholder:text-gray-400"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="targetWeight" className="text-gray-200 font-semibold">Peso Desejado (kg)</Label>
                  <Input
                    id="targetWeight"
                    type="number"
                    value={userData.targetWeight}
                    onChange={(e) => setUserData(prev => ({ ...prev, targetWeight: e.target.value }))}
                    placeholder="65"
                    className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200 placeholder:text-gray-400"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="goal" className="text-gray-200 font-semibold">Objetivo Principal</Label>
                  <Select value={userData.goal} onValueChange={(value) => setUserData(prev => ({ ...prev, goal: value }))}>
                    <SelectTrigger className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200">
                      <SelectValue placeholder="Selecione seu objetivo" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem value="lose-weight" className="text-gray-200 hover:bg-gray-700">Perder Peso</SelectItem>
                      <SelectItem value="gain-muscle" className="text-gray-200 hover:bg-gray-700">Ganhar Massa Muscular</SelectItem>
                      <SelectItem value="maintain" className="text-gray-200 hover:bg-gray-700">Manter Peso</SelectItem>
                      <SelectItem value="tone" className="text-gray-200 hover:bg-gray-700">Definir Músculos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="workoutPreference" className="text-gray-200 font-semibold">Preferência de Treino</Label>
                  <Select value={userData.workoutPreference} onValueChange={(value) => setUserData(prev => ({ ...prev, workoutPreference: value }))}>
                    <SelectTrigger className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200">
                      <SelectValue placeholder="Onde prefere treinar?" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem value="gym" className="text-gray-200 hover:bg-gray-700">Academia</SelectItem>
                      <SelectItem value="home" className="text-gray-200 hover:bg-gray-700">Casa</SelectItem>
                      <SelectItem value="both" className="text-gray-200 hover:bg-gray-700">Ambos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="activityLevel" className="text-gray-200 font-semibold">Nível de Atividade</Label>
                  <Select value={userData.activityLevel} onValueChange={(value) => setUserData(prev => ({ ...prev, activityLevel: value }))}>
                    <SelectTrigger className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200">
                      <SelectValue placeholder="Seu nível atual" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem value="sedentary" className="text-gray-200 hover:bg-gray-700">Sedentário</SelectItem>
                      <SelectItem value="light" className="text-gray-200 hover:bg-gray-700">Levemente Ativo</SelectItem>
                      <SelectItem value="moderate" className="text-gray-200 hover:bg-gray-700">Moderadamente Ativo</SelectItem>
                      <SelectItem value="very" className="text-gray-200 hover:bg-gray-700">Muito Ativo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2 mb-6">
                <Label htmlFor="restrictions" className="text-gray-200 font-semibold">Restrições Alimentares</Label>
                <Textarea
                  id="restrictions"
                  value={userData.dietaryRestrictions}
                  onChange={(e) => setUserData(prev => ({ ...prev, dietaryRestrictions: e.target.value }))}
                  placeholder="Ex: vegetariano, intolerância à lactose, alergia a nozes..."
                  rows={3}
                  className="border-2 border-purple-400/30 focus:border-cyan-400 bg-gray-700/50 text-gray-200 placeholder:text-gray-400"
                />
              </div>
              
              <div className="flex gap-4">
                <Button 
                  onClick={() => setStep(1)} 
                  variant="outline" 
                  className="flex-1 border-2 border-purple-400/50 text-purple-300 hover:bg-purple-900/30 font-semibold bg-transparent"
                >
                  Voltar
                </Button>
                <Button 
                  onClick={generatePlans}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 font-semibold"
                  disabled={!userData.name || !userData.age || !userData.height || !userData.currentWeight || !userData.goal}
                >
                  {isGenerating ? "Gerando Planos..." : "Gerar Planos"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Generated Plans */}
        {step === 3 && (
          <div className="space-y-6">
            {/* Summary Card */}
            <Card className="border-2 border-emerald-500/30 shadow-xl bg-gray-800/50 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-6 h-6" />
                  Resumo do Seu Plano
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 bg-gradient-to-br from-emerald-900/20 to-teal-900/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-xl border-2 border-cyan-400/30">
                    <div className="text-2xl font-bold text-cyan-300">{userData.currentWeight}kg</div>
                    <div className="text-sm text-cyan-400 font-semibold">Peso Atual</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 rounded-xl border-2 border-emerald-400/30">
                    <div className="text-2xl font-bold text-emerald-300">{userData.targetWeight}kg</div>
                    <div className="text-sm text-emerald-400 font-semibold">Meta</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl border-2 border-purple-400/30">
                    <div className="text-2xl font-bold text-purple-300">
                      {days.length > 0 ? Math.round(mealsByDay[days[0]]?.reduce((sum, meal) => sum + meal.calories, 0) || 0) : 0}
                    </div>
                    <div className="text-sm text-purple-400 font-semibold">Calorias/dia</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl border-2 border-orange-400/30">
                    <div className="text-2xl font-bold text-orange-300">9</div>
                    <div className="text-sm text-orange-400 font-semibold">Treinos</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Plans Tabs */}
            <Tabs defaultValue="workout" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 p-1 rounded-xl border border-gray-600">
                <TabsTrigger 
                  value="workout" 
                  className="flex items-center gap-2 data-[state=active]:bg-gray-700 data-[state=active]:text-purple-300 font-semibold text-gray-300"
                >
                  <Dumbbell className="w-4 h-4" />
                  Treinos
                </TabsTrigger>
                <TabsTrigger 
                  value="nutrition" 
                  className="flex items-center gap-2 data-[state=active]:bg-gray-700 data-[state=active]:text-purple-300 font-semibold text-gray-300"
                >
                  <Apple className="w-4 h-4" />
                  Alimentação
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="workout" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Card className="border-3 border-cyan-400/30 shadow-lg hover:shadow-xl transition-shadow bg-gray-800/50">
                    <CardHeader className="pb-3 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 rounded-t-lg">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Building2 className="w-5 h-5 text-cyan-400" />
                        Academia
                      </CardTitle>
                      <CardDescription className="text-cyan-300 font-medium">Treinos com equipamentos</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                      <Badge variant="secondary" className="mb-2 bg-cyan-500/20 text-cyan-300 border-cyan-400/30">3 fichas</Badge>
                      <p className="text-sm text-gray-300 font-medium">Peito/Ombros/Tríceps, Costas/Bíceps, Pernas/Glúteos</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-3 border-emerald-400/30 shadow-lg hover:shadow-xl transition-shadow bg-gray-800/50">
                    <CardHeader className="pb-3 bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 rounded-t-lg">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Home className="w-5 h-5 text-emerald-400" />
                        Casa
                      </CardTitle>
                      <CardDescription className="text-emerald-300 font-medium">Treinos funcionais</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                      <Badge variant="secondary" className="mb-2 bg-emerald-500/20 text-emerald-300 border-emerald-400/30">3 fichas</Badge>
                      <p className="text-sm text-gray-300 font-medium">Upper Body, Cardio/Core, Lower Body</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-3 border-purple-400/30 shadow-lg hover:shadow-xl transition-shadow bg-gray-800/50">
                    <CardHeader className="pb-3 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-t-lg">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Zap className="w-5 h-5 text-purple-400" />
                        Híbrido
                      </CardTitle>
                      <CardDescription className="text-purple-300 font-medium">Casa + Academia</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                      <Badge variant="secondary" className="mb-2 bg-purple-500/20 text-purple-300 border-purple-400/30">3 fichas</Badge>
                      <p className="text-sm text-gray-300 font-medium">Upper Body, Lower/Cardio, Full Body HIIT</p>
                    </CardContent>
                  </Card>
                </div>

                {workoutPlan.map((workout, index) => (
                  <Card key={index} className="border-2 border-gray-600/50 shadow-lg hover:shadow-xl transition-shadow bg-gray-800/50">
                    <CardHeader className="bg-gradient-to-r from-gray-700/50 to-gray-600/50 rounded-t-lg">
                      <CardTitle className="flex items-center justify-between">
                        <span className="text-gray-200">{workout.type}</span>
                        <div className="flex gap-2">
                          <Badge 
                            variant="outline" 
                            className={`font-semibold ${
                              workout.location === 'Academia' ? 'border-cyan-400/50 text-cyan-300' :
                              workout.location === 'Casa' ? 'border-emerald-400/50 text-emerald-300' :
                              'border-purple-400/50 text-purple-300'
                            }`}
                          >
                            {workout.location}
                          </Badge>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-3">
                        {workout.exercises.map((exercise, exerciseIndex) => (
                          <div key={exerciseIndex} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-700/30 to-gray-600/30 rounded-xl border border-gray-600/50 hover:shadow-md transition-shadow">
                            <div className="font-semibold text-gray-200">{exercise.name}</div>
                            <div className="flex gap-4 text-sm text-gray-300 font-medium">
                              <span className="bg-cyan-500/20 px-2 py-1 rounded-lg text-cyan-300 border border-cyan-400/30">{exercise.sets} séries</span>
                              <span className="bg-purple-500/20 px-2 py-1 rounded-lg text-purple-300 border border-purple-400/30">{exercise.reps} reps</span>
                              <span className="bg-orange-500/20 px-2 py-1 rounded-lg text-orange-300 border border-orange-400/30">{exercise.rest} descanso</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
              
              <TabsContent value="nutrition" className="space-y-4">
                {/* Meal Plans by Day */}
                {days.map((day, dayIndex) => {
                  const dayMeals = mealsByDay[day]
                  const totalCalories = dayMeals.reduce((sum, meal) => sum + meal.calories, 0)
                  const totalMacros = dayMeals.reduce(
                    (acc, meal) => ({
                      protein: acc.protein + meal.macros.protein,
                      carbs: acc.carbs + meal.macros.carbs,
                      fat: acc.fat + meal.macros.fat
                    }),
                    { protein: 0, carbs: 0, fat: 0 }
                  )

                  return (
                    <Card key={dayIndex} className="border-2 border-orange-500/30 shadow-lg hover:shadow-xl transition-shadow bg-gray-800/50">
                      <CardHeader className="bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-t-lg">
                        <CardTitle className="flex items-center justify-between">
                          <span className="text-orange-300">{day}</span>
                          <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold">{totalCalories} cal total</Badge>
                        </CardTitle>
                        <CardDescription className="text-orange-200 font-medium">
                          Proteína: {totalMacros.protein}g | Carboidratos: {totalMacros.carbs}g | Gorduras: {totalMacros.fat}g
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 bg-gradient-to-br from-orange-900/20 to-pink-900/20">
                        <div className="space-y-4">
                          {dayMeals.map((meal, mealIndex) => (
                            <div key={mealIndex} className="border-2 border-orange-400/30 rounded-xl p-4 bg-gradient-to-br from-gray-700/30 to-orange-900/20 shadow-md">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="font-bold text-orange-200">{meal.meal}</h4>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="border-orange-400/50 text-orange-300 font-semibold">{meal.time}</Badge>
                                  <Badge className="bg-gradient-to-r from-orange-400 to-pink-400 text-white font-semibold">{meal.calories} cal</Badge>
                                </div>
                              </div>
                              <div className="space-y-2">
                                {meal.foods.map((food, foodIndex) => (
                                  <div key={foodIndex} className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"></div>
                                    <span className="text-sm font-medium text-gray-200">{food}</span>
                                  </div>
                                ))}
                                <div className="flex gap-4 text-xs text-gray-300 mt-3 pt-3 border-t border-orange-400/30 font-semibold">
                                  <span className="bg-cyan-500/20 px-2 py-1 rounded-lg text-cyan-300 border border-cyan-400/30">P: {meal.macros.protein}g</span>
                                  <span className="bg-purple-500/20 px-2 py-1 rounded-lg text-purple-300 border border-purple-400/30">C: {meal.macros.carbs}g</span>
                                  <span className="bg-orange-500/20 px-2 py-1 rounded-lg text-orange-300 border border-orange-400/30">G: {meal.macros.fat}g</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </TabsContent>
            </Tabs>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button 
                onClick={() => setStep(1)} 
                variant="outline" 
                className="flex-1 border-2 border-purple-400/50 text-purple-300 hover:bg-purple-900/30 font-semibold bg-transparent"
              >
                Novo Plano
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 font-semibold">
                <Calendar className="w-4 h-4 mr-2" />
                Agendar Treinos
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}