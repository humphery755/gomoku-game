# Gomoku Game - 五子棋游戏

一个基于TypeScript开发的前端五子棋小游戏。

## 功能特点

- 15x15标准棋盘
- 双人对战（黑白轮流）
- 自动判断胜负
- 支持重新开始
- 响应式设计，支持移动端

## 技术栈

- TypeScript
- ES Modules
- 原生HTML/CSS/JavaScript
- 无第三方依赖

## 项目结构

```
gomoku-game/
├── src/                 # 源代码目录
│   ├── game.ts         # 游戏核心逻辑
│   ├── main.ts         # 主入口文件
│   ├── index.html      # HTML页面
│   └── styles.css      # 样式文件
├── dist/               # 构建输出目录
├── package.json        # 项目配置
└── tsconfig.json       # TypeScript配置
```

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 类型检查

```bash
npm run typecheck
```

### 3. 构建项目

```bash
npm run build
```

### 4. 运行游戏

构建完成后，在浏览器中打开 `dist/index.html` 文件即可开始游戏。

或者使用快捷命令（仅限macOS）：

```bash
npm run dev
```

## 游戏规则

1. 黑棋先手，双方轮流落子
2. 先在横、竖、斜任意方向连成五子者获胜
3. 棋盘下满无人获胜则为平局

## 开发说明

- 使用ES模块语法（import/export）
- 使用解构导入
- 代码包含中文注释
- 完成代码更改后进行类型检查

## 许可证

MIT
