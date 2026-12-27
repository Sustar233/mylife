import { Button, View } from '@tarojs/components'
import './DailyBudget.scss'

interface DailyBudgetProps {
  value: number
  onChange(minutes: number): void
}

export function DailyBudget({ value, onChange }: DailyBudgetProps) {
  return (
    <View className='daily-budget'>
      {[60, 120, 240, 420, 540, 720].map(minutes => (
        <Button key={minutes} className={value === minutes ? 'chip chip--active' : 'chip'} onClick={() => onChange(minutes)}>
          {minutes / 60} 小时
        </Button>
      ))}
    </View>
  )
}
