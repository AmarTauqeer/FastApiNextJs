'use client'
import { Calendar, Home, Inbox, LucideProps, ProjectorIcon, Search, Settings, TimerIcon } from 'lucide-react'
import React, { ForwardRefExoticComponent, useEffect, useState } from 'react'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from './ui/sidebar'
import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from './AuthProvider'
import { URL } from 'url'


interface IItems{
  title:string,
  url:string,
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>
}

const items = [
  {
    title: "Home",
    url: '/',
    icon: Home
  }
]
const itemsProtected = [
  {
    title: "Home",
    url: '/',
    icon: Home
  },
  {
    title: "Post",
    url: '/posts',
    icon: TimerIcon
  }
 
]

const AppSidebar = () => {

  const auth = useAuth();
  const [menuItem, setMenuItem] = useState<IItems[]>();

  useEffect(()=>{
    if (auth.isAuthenticated) {
      setMenuItem(itemsProtected);
    }else{
      setMenuItem(items);
    }
  },[auth])


  return (
    <Sidebar collapsible='icon'>
      <SidebarHeader className='py-4'>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                {/* <Image src="log.svg" alt='logo' width={20} height={20} /> */}
                <span className='text-semibold'>Fastapi and Next App</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel></SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItem!=undefined && menuItem.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>

      </SidebarFooter>
    </Sidebar>
  )
}

export default AppSidebar
