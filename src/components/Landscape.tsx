import { Image, View, Text } from '@tarojs/components'
import type { ReactNode } from 'react'
import mountains from '../assets/mountains.jpg'
import './Landscape.scss'

interface LandscapeProps {
  section: string
  title: string
  caption: string
  welcome?: boolean
  children?: ReactNode
}

export function Landscape({ section, title, caption, welcome, children }: LandscapeProps) {
  return (
    <View className={welcome ? 'landscape landscape--welcome' : 'landscape'}>
      <Image className='landscape-art' src={mountains} mode='aspectFill' />
      <View className='landscape-mist' />
      <View className='landscape-copy'>
        <View className='landscape-brand'><Text className='landscape-seal'>知域</Text>{section}</View>
        <View className='page-title'>{title}</View>
        <View className='page-subtitle'>{caption}</View>
      </View>
      {children}
    </View>
  )
}
