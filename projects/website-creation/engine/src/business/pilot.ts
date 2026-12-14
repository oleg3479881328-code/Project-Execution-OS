import type { CollectionConfig, Access } from 'payload'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'
import { getUserTenantIDs } from '@payloadcms/plugin-multi-tenant/utilities'
import { Users } from '../collections/Users'

export const businessPilot = process.env.SMART_BUSINESS_PILOT === '1'
export const isOperator = (user: unknown): boolean => Boolean(user && typeof user === 'object' && 'platformAdmin' in user && user.platformAdmin === true)
const operator: Access = ({ req }) => isOperator(req.user)
export const PilotUsers: CollectionConfig = {
  ...Users,
  access: {
    admin: ({ req }) => isOperator(req.user),
    create: operator, update: operator, delete: operator,
    read: ({ req }) => isOperator(req.user) ? true : req.user ? { id: { equals: req.user.id } } : false,
  },
  fields: [...Users.fields, {
    name: 'platformAdmin', type: 'checkbox', defaultValue: false,
    access: { create: ({req})=>isOperator(req.user), update: ({req})=>isOperator(req.user) },
  }],
}
export const Tenants: CollectionConfig = {
  slug: 'tenants',
  admin: { useAsTitle: 'name' },
  access: {
    create: operator, update: operator, delete: operator,
    read: ({ req }) => isOperator(req.user) ? true : req.user ? { id: { in: getUserTenantIDs(req.user as any) } } : false,
  },
  fields: [{ name: 'name', type: 'text', required: true }],
}
export const VisionEvents: CollectionConfig = {
  slug: 'vision-events',
  admin: { useAsTitle: 'trackId', defaultColumns: ['camera','label','observedAt','origin'] },
  access: { read: ({req})=>Boolean(req.user), create: operator, update: operator, delete: operator },
  fields: [
    {name:'trackId',type:'text',required:true},
    {name:'camera',type:'text',required:true},
    {name:'label',type:'text',required:true},
    {name:'observedAt',type:'date',required:true},
    {name:'confidence',type:'number',min:0,max:1},
    {name:'updates',type:'number',min:1},
    {name:'origin',type:'select',required:true,options:['recorded-frigate-fixture','synthetic-control']},
  ],
}
// Pilot only. Use the official plugin's default, operator-only membership assignment.
export const businessPlugins = businessPilot ? [
  multiTenantPlugin<any>({
    collections: {'vision-events':{}},
    userHasAccessToAllTenants: isOperator,
  }),
  // Existing public page/media state is not the private business-data store.
  // Keep the existing editor's read routes; deny business viewers any mutation.
  (config:any) => {
    for (const c of config.collections||[]) if (['pages','media'].includes(c.slug)) {
      c.access={...c.access,create:operator,update:operator,delete:operator}
    }
    return config
  },
] : []
