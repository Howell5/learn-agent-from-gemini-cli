---
layout: home
hero:
  name: 从 gemini-cli 学习
  text: 构建 AI Agent
  tagline: 通过生产级源码掌握 Agent 开发核心技术
  actions:
    - theme: brand
      text: 开始学习
      link: /concepts/what-is-agent
    - theme: alt
      text: 直接看源码
      link: /source-walkthrough/project-structure
features:
  - icon: 🤖
    title: 理解 Agent 本质
    details: AI Agent = LLM + 工具 + 循环。理解这个公式，你就理解了 Agent 的核心。
  - icon: ⚡
    title: 掌握工具调用
    details: 学习 Function Calling，让 Agent 能读文件、执行命令、访问网络。
  - icon: 🔄
    title: 实现 Agent 循环
    details: 理解 ReAct 模式，构建能持续推理和执行的 Agent。
  - icon: 💻
    title: 动手构建
    details: 跟着教程从零实现一个迷你 Agent，然后对照 gemini-cli 源码深入学习。
---

## 为什么选择 gemini-cli 作为学习案例？

[gemini-cli](https://github.com/google-gemini/gemini-cli) 是 Google 开源的终端 AI Agent，它展示了：

- **完整的 Agent 架构** - 从 API 调用到工具执行的完整流程
- **生产级代码质量** - TypeScript 类型安全、测试完善、架构清晰
- **真实的复杂度** - 处理了流式响应、上下文管理、循环检测等现实问题

## 学习路径

```
概念 → API → 工具 → 循环 → 源码 → 实战
```

1. **核心概念** - 理解什么是 AI Agent，ReAct 模式是什么
2. **LLM API** - 学习如何调用 Gemini API，处理流式响应
3. **工具系统** - 掌握 Function Calling，实现自定义工具
4. **Agent 循环** - 理解循环结构、状态管理、循环检测
5. **源码走读** - 深入 gemini-cli 的 Core 包实现
6. **动手实战** - 构建自己的迷你 Agent

## 快速开始

如果你想快速了解 Agent 是什么：

```typescript
// AI Agent 的本质就是这个循环
while (true) {
  const response = await llm.chat(messages)

  if (response.hasToolCall()) {
    const result = await executeTool(response.toolCall)
    messages.push({ role: 'tool', content: result })
  } else {
    return response.text() // 完成
  }
}
```

想了解更多？[开始学习 →](/zh/concepts/what-is-agent)
