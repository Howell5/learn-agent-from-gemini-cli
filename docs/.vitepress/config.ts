import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    title: 'Learn AI Agent',
    description: 'Learn how to build AI Agents by studying gemini-cli source code',

    locales: {
      zh: {
        label: '中文',
        lang: 'zh-CN',
        link: '/zh/',
        themeConfig: {
          nav: [
            { text: '概念', link: '/zh/concepts/what-is-agent' },
            { text: 'API', link: '/zh/fundamentals/llm-api' },
            { text: '工具', link: '/zh/tools/function-calling' },
            { text: '循环', link: '/zh/agent-loop/loop-structure' },
            { text: '源码', link: '/zh/source-walkthrough/project-structure' },
            { text: '实战', link: '/zh/tutorial/mini-agent' }
          ],

          sidebar: [
            {
              text: '核心概念',
              items: [
                { text: '什么是 AI Agent', link: '/zh/concepts/what-is-agent' },
                { text: 'ReAct 模式', link: '/zh/concepts/react-pattern' }
              ]
            },
            {
              text: 'LLM API 基础',
              items: [
                { text: 'LLM API 交互', link: '/zh/fundamentals/llm-api' },
                { text: 'Prompt 与流式响应', link: '/zh/fundamentals/prompt-and-streaming' }
              ]
            },
            {
              text: '工具系统',
              items: [
                { text: 'Function Calling 原理', link: '/zh/tools/function-calling' },
                { text: '工具接口设计', link: '/zh/tools/tool-interface' },
                { text: '内置工具分析', link: '/zh/tools/builtin-tools' },
                { text: '自定义工具', link: '/zh/tools/custom-tools' }
              ]
            },
            {
              text: 'Agent 循环',
              items: [
                { text: '循环结构', link: '/zh/agent-loop/loop-structure' },
                { text: '状态与上下文管理', link: '/zh/agent-loop/state-and-context' },
                { text: '循环检测', link: '/zh/agent-loop/loop-detection' }
              ]
            },
            {
              text: '源码走读',
              items: [
                { text: '项目结构', link: '/zh/source-walkthrough/project-structure' },
                { text: 'Core 包解析', link: '/zh/source-walkthrough/core-package' }
              ]
            },
            {
              text: '实战教程',
              items: [
                { text: '构建迷你 Agent', link: '/zh/tutorial/mini-agent' },
                { text: '扩展功能', link: '/zh/tutorial/extending' }
              ]
            }
          ],

          outline: {
            label: '页面导航'
          },

          docFooter: {
            prev: '上一页',
            next: '下一页'
          },

          footer: {
            message: '通过实际源码学习 AI Agent 开发',
            copyright: 'Apache 2.0 Licensed'
          }
        }
      },

      en: {
        label: 'English',
        lang: 'en-US',
        link: '/en/',
        themeConfig: {
          nav: [
            { text: 'Concepts', link: '/en/concepts/what-is-agent' },
            { text: 'API', link: '/en/fundamentals/llm-api' },
            { text: 'Tools', link: '/en/tools/function-calling' },
            { text: 'Loop', link: '/en/agent-loop/loop-structure' },
            { text: 'Source', link: '/en/source-walkthrough/project-structure' },
            { text: 'Tutorial', link: '/en/tutorial/mini-agent' }
          ],

          sidebar: [
            {
              text: 'Core Concepts',
              items: [
                { text: 'What is AI Agent', link: '/en/concepts/what-is-agent' },
                { text: 'ReAct Pattern', link: '/en/concepts/react-pattern' }
              ]
            },
            {
              text: 'LLM API Basics',
              items: [
                { text: 'LLM API Interaction', link: '/en/fundamentals/llm-api' },
                { text: 'Prompt & Streaming', link: '/en/fundamentals/prompt-and-streaming' }
              ]
            },
            {
              text: 'Tool System',
              items: [
                { text: 'Function Calling', link: '/en/tools/function-calling' },
                { text: 'Tool Interface Design', link: '/en/tools/tool-interface' },
                { text: 'Built-in Tools', link: '/en/tools/builtin-tools' },
                { text: 'Custom Tools', link: '/en/tools/custom-tools' }
              ]
            },
            {
              text: 'Agent Loop',
              items: [
                { text: 'Loop Structure', link: '/en/agent-loop/loop-structure' },
                { text: 'State & Context', link: '/en/agent-loop/state-and-context' },
                { text: 'Loop Detection', link: '/en/agent-loop/loop-detection' }
              ]
            },
            {
              text: 'Source Walkthrough',
              items: [
                { text: 'Project Structure', link: '/en/source-walkthrough/project-structure' },
                { text: 'Core Package', link: '/en/source-walkthrough/core-package' }
              ]
            },
            {
              text: 'Tutorial',
              items: [
                { text: 'Build Mini Agent', link: '/en/tutorial/mini-agent' },
                { text: 'Extending', link: '/en/tutorial/extending' }
              ]
            }
          ],

          outline: {
            label: 'On this page'
          },

          docFooter: {
            prev: 'Previous',
            next: 'Next'
          },

          footer: {
            message: 'Learn AI Agent development through real source code',
            copyright: 'Apache 2.0 Licensed'
          }
        }
      }
    },

    themeConfig: {
      search: {
        provider: 'local'
      },

      socialLinks: [
        { icon: 'github', link: 'https://github.com/google-gemini/gemini-cli' }
      ]
    },

    markdown: {
      lineNumbers: true
    }
  })
)
