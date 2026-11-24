import cloudflare from '~/data/icons/cloudflare.svg'
import github from '~/data/icons/github.svg'
import facebookPixel from '~/data/icons/facebook-pixel.svg'
import googleTagManager from '~/data/icons/google-tag-manager.svg'
import googleAnalytics from '~/data/icons/google-analytics.svg'
import googleAds from '~/data/icons/google-ads.svg'
import googleCloud from '~/data/icons/google-cloud.svg'
import googleDrive from '~/data/icons/google-drive.svg'
import microsoftClarity from '~/data/icons/microsoft-clarity.svg'
import telzio from '~/data/icons/telzio.svg'
import discord from '~/data/icons/discord.svg'
import square from '~/data/icons/square.svg'
import website from '~/data/icons/website.svg'
import shopServer from '~/data/icons/shop-server.svg'
import coolify from '~/data/icons/coolify.svg'
import umami from '~/data/icons/umami.svg'
import authentik from '~/data/icons/authentik.svg'
import n8n from '~/data/icons/n8n.svg'
import changeDetection from '~/data/icons/changedetection.svg'
import filebrowser from '~/data/icons/filebrowser.svg'
import traccar from '~/data/icons/traccar.svg'
import shlink from '~/data/icons/shlink.svg'
import cloudflared from '~/data/icons/cloudflared.svg'
import uptimeKuma from '~/data/icons/uptime-kuma.svg'
import beszel from '~/data/icons/beszel.svg'
import vikunja from '~/data/icons/vikunja.svg'
import grist from '~/data/icons/grist.svg'

export interface Node {
    id: string
    icon: string
    name: string
}

export default [
    {
        id: 'cloudflare',
        icon: cloudflare,
        name: 'Cloudflare',
    },
    {
        id: 'github',
        icon: github,
        name: 'GitHub',
    },
    {
        id: 'google-tag-manager',
        icon: googleTagManager,
        name: 'Google Tag Manager',
    },
    {
        id: 'google-analytics',
        icon: googleAnalytics,
        name: 'Google Analytics',
    },
    {
        id: 'google-ads',
        icon: googleAds,
        name: 'Google Ads',
    },
    {
        id: 'google-cloud',
        icon: googleCloud,
        name: 'Google Cloud',
    },
    {
        id: 'google-drive',
        icon: googleDrive,
        name: 'Google Drive',
    },
    {
        id: 'microsoft-clarity',
        icon: microsoftClarity,
        name: 'Microsoft Clarity',
    },
    {
        id: 'telzio',
        icon: telzio,
        name: 'Telzio',
    },
    {
        id: 'telzio-webhooks',
        icon: telzio,
        name: 'Telzio Webhooks',
    },
    {
        id: 'discord',
        icon: discord,
        name: 'Discord',
    },
    {
        id: 'discord-bot',
        icon: discord,
        name: 'Discord Bot',
    },
    {
        id: 'square',
        icon: square,
        name: 'Square',
    },
    {
        id: 'square-webhooks',
        icon: square,
        name: 'Square Webhooks',
    },
    {
        id: 'website',
        icon: website,
        name: 'Website',
    },
    {
        id: 'facebook-pixel',
        icon: facebookPixel,
        name: 'Facebook Pixel',
    },
    {
        id: 'shop-server',
        icon: shopServer,
        name: 'Shop Server',
    },
    {
        id: 'infrastructure',
        icon: coolify,
        name: 'Infrastructure',
    },
    {
        id: 'analytics',
        icon: umami,
        name: 'Analytics',
    },
    {
        id: 'auth',
        icon: authentik,
        name: 'Auth',
    },
    {
        id: 'automation',
        icon: n8n,
        name: 'Automation',
    },
    {
        id: 'change-detection',
        icon: changeDetection,
        name: 'Change Detection',
    },
    {
        id: 'files',
        icon: filebrowser,
        name: 'Files',
    },
    {
        id: 'gps',
        icon: traccar,
        name: 'GPS',
    },
    {
        id: 'links',
        icon: shlink,
        name: 'Links',
    },
    {
        id: 'ssh',
        icon: cloudflared,
        name: 'SSH',
    },
    {
        id: 'status',
        icon: uptimeKuma,
        name: 'Status',
    },
    {
        id: 'system',
        icon: beszel,
        name: 'System',
    },
    {
        id: 'tasks',
        icon: vikunja,
        name: 'Tasks',
    },
    {
        id: 'tracker',
        icon: grist,
        name: 'Tracker',
    },
    {
        id: 'tracker-webhooks',
        icon: grist,
        name: 'Tracker Webhooks',
    },
] satisfies Node[]
