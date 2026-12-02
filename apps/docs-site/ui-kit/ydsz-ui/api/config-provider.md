# config-provider

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\config-provider\config-provider.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | - | 自定义 CSS class |
| `disabled` | `boolean | undefined` | 否 | `false` | 是否禁用 |
| `open` | `boolean | undefined` | 否 | `false` | 是否可见（受控模式） |
| `theme` | `ConfigProviderTheme | undefined` | 否 | `"auto"` | 主题模式。 <ul>   <li><code>light</code> — 固定浅色主题</li>   <li><code>dark</code> — 固定暗色主题</li>   <li><code>auto</code> — 跟随 prefers-color-scheme</li> </ul> |
| `locale` | `LocaleLang | undefined` | 否 | `"zh-CN"` | 全局国际化语种。 <ul>   <li><code>zh-CN</code> — 简体中文</li>   <li><code>en-US</code> — English</li> </ul> |
| `density` | `DensityMode | undefined` | 否 | `"standard"` | 全局密度档位。 <ul>   <li><code>compact</code> — 紧凑：减小间距与字号</li>   <li><code>standard</code> — 标准（默认）</li>   <li><code>loose</code> — 宽松：增大间距</li> </ul> |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `confirm` | `[]` | - |
| `cancel` | `[]` | - |
| `update:open` | `[value: boolean]` | - |
| `theme-change` | `[theme: ConfigProviderTheme]` | - |
| `locale-change` | `[locale: LocaleLang]` | - |
| `density-change` | `[density: DensityMode]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `open` | `boolean` | 是否可见（受控模式） |
| `theme` | `ConfigProviderTheme` | 主题模式。 <ul>   <li><code>light</code> — 固定浅色主题</li>   <li><code>dark</code> — 固定暗色主题</li>   <li><code>auto</code> — 跟随 prefers-color-scheme</li> </ul> |
| `locale` | `LocaleLang` | 全局国际化语种。 <ul>   <li><code>zh-CN</code> — 简体中文</li>   <li><code>en-US</code> — English</li> </ul> |
| `density` | `DensityMode` | 全局密度档位。 <ul>   <li><code>compact</code> — 紧凑：减小间距与字号</li>   <li><code>standard</code> — 标准（默认）</li>   <li><code>loose</code> — 宽松：增大间距</li> </ul> |
| `class` | `string | undefined` | 自定义 CSS class |
| `onConfirm` | `(() => any) | undefined` | - |
| `onCancel` | `(() => any) | undefined` | - |
| `onUpdate:open` | `((value: boolean) => any) | undefined` | - |
| `onTheme-change` | `((theme: ConfigProviderTheme) => any) | undefined` | - |
| `onLocale-change` | `((locale: LocaleLang) => any) | undefined` | - |
| `onDensity-change` | `((density: DensityMode) => any) | undefined` | - |
