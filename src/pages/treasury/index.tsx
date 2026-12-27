import { Landscape } from '../../components/Landscape'
import { View } from '@tarojs/components'
import { RewardStore } from '../../components/RewardStore'
import { useWorld } from '../../state/world-context'
import './index.scss'

export default function TreasuryPage() {
  const { hydrated } = useWorld()

  if (!hydrated) return <View className='page-shell loading-screen'>正在清点国库…</View>

  return (
    <View className='page-shell treasury-page'>
      <Landscape section='国库' title='军饷与犒赏' caption='用每一次专注，换一份喜欢的奖励。' />
      <RewardStore />
    </View>
  )
}
