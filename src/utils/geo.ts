import type { GeoNode } from '../types/geo'

export const isTerminalNode = (node: GeoNode): boolean => (node.children?.length ?? 0) === 0

export const sortByName = (nodes: GeoNode[]): GeoNode[] => {
  return [...nodes].sort((a, b) => a.name.localeCompare(b.name, 'ru'))
}

export const findNodeById = (root: GeoNode, id: number): GeoNode | null => {
  if (root.id === id) {
    return root
  }

  if (!root.children?.length) {
    return null
  }

  for (const child of root.children) {
    const found = findNodeById(child, id)
    if (found) {
      return found
    }
  }

  return null
}

export const findNodeByIdInForest = (roots: GeoNode[], id: number): GeoNode | null => {
  for (const root of roots) {
    const found = findNodeById(root, id)
    if (found) {
      return found
    }
  }

  return null
}

export const findPathById = (root: GeoNode, id: number): GeoNode[] => {
  const path: GeoNode[] = []

  const dfs = (node: GeoNode): boolean => {
    path.push(node)

    if (node.id === id) {
      return true
    }

    if (node.children?.length) {
      for (const child of node.children) {
        if (dfs(child)) {
          return true
        }
      }
    }

    path.pop()
    return false
  }

  return dfs(root) ? path : []
}

export const findPathByIdInForest = (roots: GeoNode[], id: number): GeoNode[] => {
  for (const root of roots) {
    const path = findPathById(root, id)
    if (path.length > 0) {
      return path
    }
  }

  return []
}

export const includesByName = (name: string, query: string): boolean => {
  return name.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru'))
}

export const getTopByCount = (nodes: GeoNode[], limit: number): GeoNode[] => {
  return [...nodes]
    .sort((a, b) => {
      const left = a.count ?? 0
      const right = b.count ?? 0
      if (left !== right) {
        return right - left
      }

      return a.name.localeCompare(b.name, 'ru')
    })
    .slice(0, limit)
}

