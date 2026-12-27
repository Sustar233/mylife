import { DailyBudget } from './DailyBudget'
import { useState } from 'react'
import { Button, Input, Text, Textarea, View } from '@tarojs/components'
import { ASSAULT_DEADLINE } from '../domain/assault'
import { TOUR_GUIDE_TEMPLATE } from '../domain/templates'
import { showUserToast } from '../services/taro-ui'
import { useWorld } from '../state/world-context'
import './CampaignCreator.scss'

interface CampaignCreatorProps {
  onCreated?: () => void
}

export function CampaignCreator({ onCreated }: CampaignCreatorProps) {
  const { actions, now } = useWorld()
  const assaultOpen = Date.parse(now) < Date.parse(ASSAULT_DEADLINE)
  const [expanded, setExpanded] = useState(false)
  const template = TOUR_GUIDE_TEMPLATE
  const [title, setTitle] = useState(template.defaultTitle)
  const [goal, setGoal] = useState(template.defaultGoal)
  const [capitalCriteria, setCapitalCriteria] = useState(template.defaultCapitalCriteria)
  const [dailyTroops, setDailyTroops] = useState(60)
  const [mode, setMode] = useState<'standard' | 'assault'>('standard')
  const [importedKeys, setImportedKeys] = useState<string[]>([])

  const toggleImported = (key: string) => {
    setImportedKeys((current) => current.includes(key)
      ? current.filter((item) => item !== key)
      : [...current, key])
  }

  const create = () => {
    if (!title.trim() || !goal.trim() || !capitalCriteria.trim()) {
      showUserToast('请补全战役目标')
      return
    }
    const result = actions.createCampaign({
      templateType: template.type,
      title,
      goal,
      capitalCriteria,
      dailyTroops,
      mode: assaultOpen ? mode : 'standard',
      importedTemplateKeys: importedKeys
    })
    if (!result.ok) {
      showUserToast(result.message)
      return
    }
    showUserToast('战役地图已生成', 'success')
    onCreated?.()
  }

  return (
    <View className='campaign-creator'>
      <View className='creator-grid'>
        <View className='paper-card creator-block'>
          <View className='section-title'><Text className='creator-index'>01</Text>战役目标</View>
          <View className='template-card'>
            <Text className='template-seal'>{template.icon}</Text>
            <View>
              <View className='template-name'>{template.name}备考</View>
              <View className='template-tagline'>{template.tagline}</View>
            </View>
          </View>
          <Text className='field-label'>战役名称</Text>
          <Input className='text-input' value={title} maxlength={24} onInput={event => setTitle(event.detail.value)} />
          <Text className='field-label'>学习目标</Text>
          <Textarea className='text-area' value={goal} maxlength={80} onInput={event => setGoal(event.detail.value)} />
          <Text className='field-label'>胜利条件</Text>
          <Textarea className='text-area' value={capitalCriteria} maxlength={100} onInput={event => setCapitalCriteria(event.detail.value)} />
        </View>
        <View className='paper-card creator-block'>
          <View className='section-title'><Text className='creator-index'>02</Text>作战计划</View>
          <Text className='field-label'>战役模式</Text>
          <View className='creator-modes'>
            <Button className={mode === 'standard' || !assaultOpen ? 'chip chip--active' : 'chip'} onClick={() => setMode('standard')}>常规模式</Button>
            <Button className={mode === 'assault' && assaultOpen ? 'chip chip--active' : 'chip'} disabled={!assaultOpen} onClick={() => { setMode('assault'); setDailyTroops(420) }}>{assaultOpen ? '突击模式' : '突击已截止'}</Button>
          </View>
          <View className='import-hint'>{mode === 'assault' && assaultOpen ? '2026 年 11 月 21 日零点截止，每日目标 7 小时，共 70 小时且全部节点验收通过。复习逾期每 6 小时扣 15 稳定度。' : '不限截止日期，每天按自己的节奏学习。'}</View>
          <Text className='field-label'>每日学习时长</Text>
          <DailyBudget value={dailyTroops} onChange={setDailyTroops} />
          <View className='import-hint'>每天零点恢复 {dailyTroops} 分钟兵力。</View>
          <Button className='import-toggle' onClick={() => setExpanded(value => !value)}>
            <Text>导入已有能力 · {importedKeys.length ? '已选 ' + importedKeys.length + ' 项' : '可选'}</Text>
            <Text>{expanded ? '收起 −' : '展开 +'}</Text>
          </Button>
          {expanded && <View>
            <View className='import-hint'>选中的知识点将成为初始领地，稳定度为 80。长期不复习会出现叛军。</View>
            <View className='chip-row import-list'>
              {template.nodes.filter(node => node.kind !== 'capital').map(node => (
                <Button key={node.key} className={importedKeys.includes(node.key) ? 'chip chip--active' : 'chip'} onClick={() => toggleImported(node.key)}>
                  {importedKeys.includes(node.key) ? '✓ ' : ''}{node.title}
                </Button>
              ))}
            </View>
          </View>}
          <Button className='primary-button create-button' onClick={create}>生成战役地图　→</Button>
        </View>
      </View>
    </View>
  )
}
