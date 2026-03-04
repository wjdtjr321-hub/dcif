import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { masterApi } from '../api/services'

export default function Sidebar() {
  const [menuTree, setMenuTree] = useState([])
  const [open, setOpen] = useState({}) // 메뉴별 열림 상태 관리
  const navigate = useNavigate()

  useEffect(() => {
    fetchMenu()
  }, [])

  const fetchMenu = async () => {
    try {
      const menuList = await masterApi.getMenuList()
      const tree = buildTree(menuList)
      setMenuTree(tree)
      console.log('menuTree:', tree)
    } catch (err) {
      console.error('메뉴 조회 실패', err)
    }
  }

  // parent_id 기준 재귀 트리 생성
  const buildTree = (list, parentId = null) => {
    return list
      .filter((item) => {
        // parentId가 null이면 parent_id가 없거나 null인 것 선택
        if (parentId === null) return !item.parent_id && item.lv === 1
        return item.parent_id === parentId
      })
      .map((item) => ({
        ...item,
        children: buildTree(list, item.menu_id),
      }))
  }

  const toggle = (id) => {
    setOpen((prev) => ({ ...prev, [id]: !prev[id] })) // 개별 메뉴 열기/닫기
  }

  const onClickItem = (item) => {
    if (item.path) {
      navigate('/' + item.path) // path가 있으면 이동
    } else if (item.children && item.children.length > 0) {
      toggle(item.menu_id) // path 없으면 하위 메뉴 열기/닫기
    }
  }

  const renderMenu = (items = []) => {
    return (
      <ul className="menu-root">
        {items.map((item) => {
          const children = item.children || []
          const hasChildren = children.length > 0

          return (
            <li key={item.menu_id} className="menu-group">
              <div
                className={`menu-main ${item.path ? 'link-item' : ''}`}
                onClick={() => onClickItem(item)}
              >
                <span>{item.menu_name}</span>
                {hasChildren && !item.path && (
                  <span className={`chev ${open[item.menu_id] ? 'open' : ''}`}>▸</span>
                )}
              </div>

              {hasChildren && !item.path && (
                <ul className={`menu-sub ${open[item.menu_id] ? 'expanded' : ''}`}>
                  {renderMenu(children)}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">메뉴</div>
      {renderMenu(menuTree)}
    </aside>
  )
}