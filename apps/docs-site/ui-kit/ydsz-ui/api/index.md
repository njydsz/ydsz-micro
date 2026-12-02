# YDSZ UI — 组件 API 参考

> 本目录由 `bash/gen-component-docs.mts` 自动生成（vue-component-meta 解析），请勿手动编辑。
> 共 406 个组件。

## 组件索引

| 组件 | 说明 |
|------|------|
| [accordion](./accordion.md) | - |
| [affix](./affix.md) | 占位：固定后保持高度撑开 |
| [alert](./alert.md) | - |
| [alert-dialog](./alert-dialog.md) | - |
| [anchor](./anchor.md) | - |
| [avatar](./avatar.md) | - |
| [avatar-group](./avatar-group.md) | 可见头像 |
| [back-top](./back-top.md) | - |
| [badge](./badge.md) | - |
| [breadcrumb](./breadcrumb.md) | 基础面包屑：渲染层级路径，支持图标与末级下拉。 末级带下拉是为了在层级很深时展示被折叠的中间节点，避免路径过长撑破顶栏。 |
| [breadcrumb-background](./breadcrumb-background.md) | - |
| [bulk-actions](./bulk-actions.md) | - |
| [button](./button.md) | - |
| [card](./card.md) | - |
| [card-list](./card-list.md) | - |
| [carousel](./carousel.md) | - |
| [cascader](./cascader.md) | 触发器 |
| [checkbox](./checkbox.md) | - |
| [collapse](./collapse.md) | 头部 |
| [color-picker](./color-picker.md) | - |
| [config-provider](./config-provider.md) | - |
| [context-menu](./context-menu.md) | - |
| [count-tag](./count-tag.md) | - |
| [countdown](./countdown.md) | 标题插槽 |
| [date-picker](./date-picker.md) | - |
| [descriptions](./descriptions.md) | - |
| [dialog](./dialog.md) | - |
| [DialogOverlay](./DialogOverlay.md) | 对话框遮罩：铺满视口的半透明遮罩层。 带 data-dismissable-modal 标记（值为菜单 id），供外部的点击关闭逻辑识别 |
| [diff-viewer](./diff-viewer.md) | header |
| [divider](./divider.md) | - |
| [dropdown](./dropdown.md) | - |
| [dropdown-menu](./dropdown-menu.md) | - |
| [float-button](./float-button.md) | - |
| [form](./form.md) | - |
| [hover-card](./hover-card.md) | - |
| [icon-picker](./icon-picker.md) | - |
| [image](./image.md) | - |
| [image-editor](./image-editor.md) | header |
| [input](./input.md) | - |
| [input-number](./input-number.md) | - |
| [label](./label.md) | - |
| [list](./list.md) | - |
| [mention](./mention.md) | - |
| [message](./message.md) | - |
| [number-field](./number-field.md) | - |
| [OrgNode](./OrgNode.md) | 节点卡片 |
| [OrgTreeNode](./OrgTreeNode.md) | - |
| [page-header](./page-header.md) | - |
| [pagination](./pagination.md) | - |
| [password-strength](./password-strength.md) | - |
| [pin-input](./pin-input.md) | - |
| [popover](./popover.md) | - |
| [progress](./progress.md) | 线性 |
| [qr-code](./qr-code.md) | - |
| [radio-group](./radio-group.md) | - |
| [rate](./rate.md) | - |
| [resizable](./resizable.md) | - |
| [result](./result.md) | - |
| [scroll-area](./scroll-area.md) | - |
| [segmented](./segmented.md) | - |
| [separator](./separator.md) | - |
| [sheet](./sheet.md) | - |
| [SheetOverlay](./SheetOverlay.md) | 抽屉的遮罩层：铺满视口盖住底层内容，并锁住页面滚动。 从 DISMISSABLE_DRAWER_ID 注入出 id 并写到 data-dismissable-drawer 上， |
| [SidebarMenuItem](./SidebarMenuItem.md) | Icon |
| [skeleton](./skeleton.md) | avatar 占位 |
| [slider](./slider.md) | 滑轨 |
| [space](./space.md) | - |
| [splitter](./splitter.md) | - |
| [statistic](./statistic.md) | - |
| [steps](./steps.md) | - |
| [switch](./switch.md) | - |
| [table](./table.md) | - |
| [tabs](./tabs.md) | - |
| [tabs-indicator](./tabs-indicator.md) | 分段控制器中随选中项滑动的指示块：位置直接消费 radix YdTabs 暴露的 --radix-tabs-indicator-position 变量做 translate，宽度默认 w-1/2， |
| [textarea](./textarea.md) | - |
| [theme](./theme.md) | - |
| [ThemeToggle](./ThemeToggle.md) | 主题切换器：在亮色 / 暗色模式之间切换，带太阳/月亮图标动画。 持久化用户选择到 localStorage('ydsz-theme')，初始化时优先读取本地存储； |
| [timeline](./timeline.md) | - |
| [toggle](./toggle.md) | - |
| [toggle-group](./toggle-group.md) | - |
| [toolbar](./toolbar.md) | - |
| [tooltip](./tooltip.md) | - |
| [TourHint](./TourHint.md) | - |
| [transfer](./transfer.md) | 左侧面板 |
| [tree](./tree.md) | 树形选择组件：在扁平化后的节点列表上做渲染，支持单选/多选、复选框、搜索与展开动画。 先把树压平成一维数组再渲染，是为了用虚拟滚动和下标定位代替递归组件： |
| [typography](./typography.md) | - |
| [upload](./upload.md) | - |
| [watermark](./watermark.md) | - |
| [YdAccordion](./YdAccordion.md) | - |
| [YdAccordionContent](./YdAccordionContent.md) | 手风琴展开区：承载 radix 的展开/收起高度动画，内容再包一层 div 承载内边距。 内边距放在内层 div 而不是内容容器本身，是因为高度动画需要容器高度可从 0 平滑过渡； |
| [YdAccordionItem](./YdAccordionItem.md) | 手风琴的单条目：转发 radix YdAccordionItem 的 value / disabled 等属性，并统一加下分隔线。 分隔线固定在条目底部（border-b）而非顶部， |
| [YdAccordionTrigger](./YdAccordionTrigger.md) | 手风琴标题按钮：内部固定包一层 AccordionHeader， 因为 radix 要求触发器必须位于 heading 之内，否则标题层级语义不成立。 |
| [YdAdvancedFilterBar](./YdAdvancedFilterBar.md) | 搜索框 |
| [YdAffix](./YdAffix.md) | 占位元素 |
| [YdAlert](./YdAlert.md) | - |
| [YdAlertBanner](./YdAlertBanner.md) | - |
| [YdAlertDialog](./YdAlertDialog.md) | - |
| [YdAlertDialogAction](./YdAlertDialogAction.md) | - |
| [YdAlertDialogCancel](./YdAlertDialogCancel.md) | - |
| [YdAlertDialogContent](./YdAlertDialogContent.md) | 确认对话框的内容容器：负责 Portal 挂载、遮罩、进出场动画与 opened / closed / close 事件。 modal（默认 true）决定遮罩是否渲染，也决定是否锁滚动； |
| [YdAlertDialogDescription](./YdAlertDialogDescription.md) | 确认对话框的说明文字：补充标题之外的后果描述，使用弱化色以突出标题。 无障碍要点：radix 会把本组件的文本注册为对话框的 aria-describedby， |
| [YdAlertDialogOverlay](./YdAlertDialogOverlay.md) | 确认对话框的遮罩层：铺满视口并按 z-popup 层级盖住页面内容，点击即触发 close。 挂载期间通过 useScrollLock 锁定 body 滚动 —— |
| [YdAlertDialogTitle](./YdAlertDialogTitle.md) | 确认对话框的标题：radix 会将其注册为对话框的 aria-labelledby， 因此本组件不可省略，否则读屏用户会听到一个无标题的对话框。 |
| [YdAlertDialogTrigger](./YdAlertDialogTrigger.md) | - |
| [YdAnchor](./YdAnchor.md) | - |
| [YdAnchorLink](./YdAnchorLink.md) | 激活指示器 |
| [YdAutoComplete](./YdAutoComplete.md) | loading spinner 或 清空按钮 |
| [YdAvatar](./YdAvatar.md) | 头像容器：按 shape / size 两个维度从 cva 变体中取类名，默认圆形小号。 尺寸与圆角全部由 avatarVariant 统一产出，外部若要覆盖必须走 cn()， |
| [YdAvatarFallback](./YdAvatarFallback.md) | - |
| [YdAvatarGroup](./YdAvatarGroup.md) | - |
| [YdAvatarImage](./YdAvatarImage.md) | - |
| [YdAvatarSmart](./YdAvatarSmart.md) | 头像容器：融合 radix 的 AvatarRoot / YdAvatarImage / YdAvatarFallback 三态。 合在一个组件里是为了让调用方只传 src 与 alt：加载成功显示图片、失败或加载中 |
| [YdBackTop](./YdBackTop.md) | 回到顶部悬浮按钮：滚动超过阈值后出现，点击平滑滚回顶部。 显隐与滚动行为全部委托给 useBackTop，本组件只负责定位与呈现， |
| [YdBadge](./YdBadge.md) | 状态标签：按语义 variant 取 cva 变体类名，用于标注状态、计数与分类。 刻意不提供 size 维度 —— 标签需要跟随所在文本的行高， |
| [YdBreadcrumb](./YdBreadcrumb.md) | - |
| [YdBreadcrumbEllipsis](./YdBreadcrumbEllipsis.md) | 面包屑的折叠占位：层级过深时代表被省略的中间层。 整体标记 aria-hidden 与 role=presentation，因为省略号本身不携带信息； |
| [YdBreadcrumbItem](./YdBreadcrumbItem.md) | 面包屑中的一级：渲染为 li，保证外层 YdBreadcrumbList 的有序列表语义成立。 注意分隔符（YdBreadcrumbSeparator）本身也是一个 li， |
| [YdBreadcrumbLink](./YdBreadcrumbLink.md) | 面包屑中可点击的一级：默认渲染为 a，可通过 as / asChild 换成 RouterLink 等组件。 用 radix Primitive 而非硬编码 a 标签，是为了让面包屑能直接接入路由链接， |
| [YdBreadcrumbList](./YdBreadcrumbList.md) | 面包屑的层级列表：渲染为 ol 而非 ul，因为面包屑的先后顺序代表层级由浅到深。 允许换行（flex-wrap + break-words）是必要的 —— |
| [YdBreadcrumbPage](./YdBreadcrumbPage.md) | 面包屑的当前页：渲染为 span 并标记 aria-current="page"，不是链接。 使用弱化主色而非高亮色，让视觉焦点落在其祖先层级上； |
| [YdBreadcrumbPro](./YdBreadcrumbPro.md) | - |
| [YdBreadcrumbSeparator](./YdBreadcrumbSeparator.md) | 面包屑的分隔符：渲染为 li 并标记 aria-hidden，默认图标为 ChevronRight。 对辅助技术隐藏是因为分隔符纯属视觉装饰，若参与播报， |
| [YdBreadcrumbView](./YdBreadcrumbView.md) | - |
| [YdBulkActions](./YdBulkActions.md) | - |
| [YdButton](./YdButton.md) | 按钮：由 cva 变体产出 variant / size 两组类名，默认渲染为原生 button。 基于 radix Primitive 而非硬编码 button，是为了支持 as / asChild —— |
| [YdButtonGroup](./YdButtonGroup.md) | 按钮组容器：为一组按钮提供统一的间距与圆角衔接。 相邻按钮共享边框（除首尾外去掉内侧圆角与重复边线），使一组操作在视觉上连成整体； |
| [YdButtonSmart](./YdButtonSmart.md) | 通用按钮：在基础 YdButtonSmart 之上补充 loading、图标与自定义渲染能力。 内容由默认插槽承载，因此图标与文案的排布交给调用方，组件只保证内边距、 |
| [YdCalendar](./YdCalendar.md) | 快捷选项 |
| [YdCalendarPanel](./YdCalendarPanel.md) | 星期标题行 |
| [YdCard](./YdCard.md) | 卡片容器：提供统一的圆角、边框、阴影与背景。 纯展示容器，不包装 radix 组件；hoverable 开启时叠加悬停反馈，用于可点击的卡片。 |
| [YdCardContent](./YdCardContent.md) | 卡片内容区：承载正文的容器。 上内边距置 0（p-6 pt-0）是因为它通常紧跟在 YdCardHeader 之后， |
| [YdCardDescription](./YdCardDescription.md) | 卡片描述文本：弱化显示的辅助说明。 使用 p 标签而非 div：描述属于正文内容，需要正确的段落语义， |
| [YdCardFooter](./YdCardFooter.md) | 卡片底部区：承载操作按钮的容器。 与 YdCardContent 同样是 p-6 pt-0，让底部操作与正文保持同一水平内边距； |
| [YdCardGrid](./YdCardGrid.md) | 加载态：栅格骨架 |
| [YdCardHeader](./YdCardHeader.md) | 卡片头部区：容纳标题与描述的纵向排布容器。 用 flex 纵向布局加固定间距，让标题与描述的间距不依赖具体元素的 margin， |
| [YdCardList](./YdCardList.md) | 加载态骨架屏 |
| [YdCardTitle](./YdCardTitle.md) | 卡片标题：以 h3 渲染的区块标题。 固定为 h3 而非可配置层级：卡片通常嵌在已有 h2 的页面区块内，固定层级可避免 |
| [YdCarousel](./YdCarousel.md) | 内容区 |
| [YdCascader](./YdCascader.md) | 触发器 |
| [YdCheckbox](./YdCheckbox.md) | 复选框：包装 radix CheckboxRoot，并补充 indeterminate 半选态与自定义指示器。 半选态用于「全选」这类表达「子项部分选中」的场景，原生 checkbox 只能通过脚本 |
| [YdCheckboxSmart](./YdCheckboxSmart.md) | - |
| [YdCheckButtonGroup](./YdCheckButtonGroup.md) | 可勾选按钮组：把一组按钮当作单选/多选控件使用。 适用于筛选器等「选项少、需要一眼看全」的场景，比下拉少一次点击。 |
| [YdCodeHighlighter](./YdCodeHighlighter.md) | [\s\S]*? |
| [YdCol](./YdCol.md) | 栅格列组件 —— 与 YdRow 配对使用。 API 对齐 Element Plus ElCol： |
| [YdCollapse](./YdCollapse.md) | - |
| [YdCollapseItem](./YdCollapseItem.md) | 触发器 |
| [YdColorPicker](./YdColorPicker.md) | 触发器 |
| [YdColumnChooser](./YdColumnChooser.md) | YdColumnChooser —— 表格列显隐配置面板。 <p>以 Popover 形式展示全部可隐藏列的 checkbox 列表，提供： |
| [YdCommandMenu](./YdCommandMenu.md) | 搜索框 |
| [YdConfirmDialog](./YdConfirmDialog.md) | 关闭按钮 |
| [YdConfirmPopup](./YdConfirmPopup.md) | 箭头 |
| [YdContextHelp](./YdContextHelp.md) | 横条风格 |
| [YdContextMenu](./YdContextMenu.md) | 右键菜单：接收菜单数据并在触发区域内渲染上下文菜单。 以数据驱动（menus）而非插槽逐个声明，便于与路由、权限配置对接； |
| [YdContextMenuCheckboxItem](./YdContextMenuCheckboxItem.md) | 右键菜单的勾选菜单项：带勾选标记的菜单项。 用于可切换的开关型操作，menuitemcheckbox 语义由 radix 保证， |
| [YdContextMenuContent](./YdContextMenuContent.md) | 右键菜单内容浮层：包装 radix YdContextMenuContent，定义浮层的定位与外观。 浮层以 Portal 形式挂到 body，避免被父级 overflow 裁剪或受祖先 z-index 影响。 |
| [YdContextMenuGroup](./YdContextMenuGroup.md) | - |
| [YdContextMenuItem](./YdContextMenuItem.md) | 右键菜单项：包装 radix YdContextMenuItem，补充 inset 对齐选项。 inset 用于让本项与带图标/勾选标记的项左对齐 —— 这些标记会占用固定的前置宽度， |
| [YdContextMenuLabel](./YdContextMenuLabel.md) | 右键菜单分组标题：为一组菜单项提供说明性标题。 纯展示元素、不可聚焦，因此不参与键盘导航序列； |
| [YdContextMenuPortal](./YdContextMenuPortal.md) | - |
| [YdContextMenuRadioGroup](./YdContextMenuRadioGroup.md) | - |
| [YdContextMenuRadioItem](./YdContextMenuRadioItem.md) | 右键菜单单选项：在单选组内表示互斥选项之一。 必须置于 YdContextMenuRadioGroup 内使用，否则拿不到互斥上下文， |
| [YdContextMenuSeparator](./YdContextMenuSeparator.md) | 右键菜单分隔线：在菜单项之间绘制视觉分组线。 纯装饰元素，对辅助技术不可见；语义分组应通过 YdContextMenuGroup 表达， |
| [YdContextMenuShortcut](./YdContextMenuShortcut.md) | 右键菜单快捷键提示：右对齐展示组合键文案。 只做展示，不绑定键盘事件 —— 实际快捷键需由调用方自行注册， |
| [YdContextMenuSub](./YdContextMenuSub.md) | - |
| [YdContextMenuSubContent](./YdContextMenuSubContent.md) | 子菜单内容浮层：定义子菜单展开后的面板外观。 内容类型复用 YdDropdownMenuSubContent 的 props：两者的内容区配置完全一致， |
| [YdContextMenuSubTrigger](./YdContextMenuSubTrigger.md) | 子菜单触发器：渲染带展开指示的菜单项，悬停或右方向键展开子菜单。 展开与收起的延迟由 radix 处理，避免鼠标斜向移动时误收起子菜单。 |
| [YdContextMenuTrigger](./YdContextMenuTrigger.md) | - |
| [YdCountdown](./YdCountdown.md) | - |
| [YdCountTag](./YdCountTag.md) | - |
| [YdCountToAnimator](./YdCountToAnimator.md) | 数字滚动动画：让数值在指定时长内从起始值过渡到目标值。 基于 VueUse 的 useTransition 实现缓动，用于仪表盘等指标卡，避免数字突变 |
| [YdDashboardGrid](./YdDashboardGrid.md) | 空状态 |
| [YdDataTable](./YdDataTable.md) | 工具栏：列选择器 / Excel 导出 / 已选行导出（showToolbar=true 时显示） |
| [YdDataTableCell](./YdDataTableCell.md) | - |
| [YdDataTableHeadCell](./YdDataTableHeadCell.md) | - |
| [YdDataView](./YdDataView.md) | 头部插槽 |
| [YdDatePicker](./YdDatePicker.md) | 触发器区域（inline 模式不渲染） |
| [YdDescriptions](./YdDescriptions.md) | 描述列表组件：以网格布局展示多个「标签 — 文本」字段对， 用于详情页、审计记录等场景的结构化信息展示。 |
| [YdDescriptionsItem](./YdDescriptionsItem.md) | 描述列表字段项：承载「标签 — 文本」一对信息，由 YdDescriptions 容器编排网格位置。 与 EP ElDescriptionsItem 的契约对齐： |
| [YdDialog](./YdDialog.md) | - |
| [YdDialogClose](./YdDialogClose.md) | - |
| [YdDialogContent](./YdDialogContent.md) | - |
| [YdDialogDescription](./YdDialogDescription.md) | 对话框描述：为对话框提供补充说明，并关联到无障碍描述。 会被 radix 用作 aria-describedby 的目标，建议始终提供；缺省时读屏只播报标题， |
| [YdDialogFooter](./YdDialogFooter.md) | 对话框底部操作区：排布对话框的操作按钮。 窄屏下改为纵向反向排列（flex-col-reverse），让主操作位于最下方、更贴近拇指； |
| [YdDialogHeader](./YdDialogHeader.md) | 对话框头部区：排布标题与描述。 窄屏居中、宽屏左对齐：移动端标题居中更符合阅读习惯，宽屏左对齐与正文基线一致。 |
| [YdDialogScrollContent](./YdDialogScrollContent.md) | 可滚动对话框内容区：内容超高时内部滚动，而不是让整页滚动。 额外开放 zIndex（默认 1000）：对话框常与其它浮层（抽屉、下拉）叠加， |
| [YdDialogTitle](./YdDialogTitle.md) | 对话框标题：作为无障碍标题关联到对话框本体。 会被 radix 用作 aria-labelledby 的目标，缺失会导致对话框对读屏「无标题」， |
| [YdDialogTrigger](./YdDialogTrigger.md) | - |
| [YdDivider](./YdDivider.md) | 水平带标签 |
| [YdDomainFilterPanel](./YdDomainFilterPanel.md) | 头部：标题 + 计数 |
| [YdDrawer](./YdDrawer.md) | YdDrawer —— 侧滑式抽屉面板。 <p>从屏幕边缘（上下左右）滑入的浮层面板，用于详情展示、表单编辑等「当前任务的中断 / 延续」场景。 |
| [YdDrawerContainer](./YdDrawerContainer.md) | YdDrawerContainer —— 全局抽屉容器，承载命令式打开的多个抽屉。 <p>在应用根节点挂载一次即可： |
| [YdDropdown](./YdDropdown.md) | 下拉菜单便利性封装 —— 配置式 options 用法。 用法一（配置式，快速声明）： |
| [YdDropdownMenu](./YdDropdownMenu.md) | - |
| [YdDropdownMenuCheckboxItem](./YdDropdownMenuCheckboxItem.md) | 下拉菜单的勾选菜单项：用于可切换的开关型操作。 勾选状态由 radix 以 menuitemcheckbox 语义维护，读屏会播报选中与否； |
| [YdDropdownMenuContent](./YdDropdownMenuContent.md) | 下拉菜单内容浮层：定义浮层的定位、动画与外观。 经 Portal 挂到 body 渲染，避免被父级 overflow 裁剪； |
| [YdDropdownMenuGroup](./YdDropdownMenuGroup.md) | - |
| [YdDropdownMenuItem](./YdDropdownMenuItem.md) | 下拉菜单项：包装 radix YdDropdownMenuItem，补充 inset 对齐选项。 inset 用于与带图标或勾选标记的项保持左对齐；这些标记占用固定前置宽度， |
| [YdDropdownMenuLabel](./YdDropdownMenuLabel.md) | 下拉菜单分组标题：为一组菜单项提供说明性标题。 不可聚焦、不参与键盘导航；需要可交互请改用 YdDropdownMenuItem。 |
| [YdDropdownMenuRadioGroup](./YdDropdownMenuRadioGroup.md) | - |
| [YdDropdownMenuRadioItem](./YdDropdownMenuRadioItem.md) | 下拉菜单单选项：在单选组内表示互斥选项之一。 必须置于 YdDropdownMenuRadioGroup 内，否则拿不到互斥上下文，会退化为普通项。 |
| [YdDropdownMenuSeparator](./YdDropdownMenuSeparator.md) | 下拉菜单分隔线：在菜单项之间绘制视觉分组线。 纯装饰元素，对辅助技术不可见；语义分组请用 YdDropdownMenuGroup 表达。 |
| [YdDropdownMenuShortcut](./YdDropdownMenuShortcut.md) | 下拉菜单快捷键提示：右对齐展示组合键文案。 只做展示、不绑定键盘事件；实际快捷键需由调用方自行注册。 |
| [YdDropdownMenuSmart](./YdDropdownMenuSmart.md) | - |
| [YdDropdownMenuSub](./YdDropdownMenuSub.md) | - |
| [YdDropdownMenuSubContent](./YdDropdownMenuSubContent.md) | 下拉菜单的子菜单面板：承载二级菜单的浮层容器与进出场动画。 动画类名按 data-side 分别定义四个方向的滑入偏移， |
| [YdDropdownMenuSubTrigger](./YdDropdownMenuSubTrigger.md) | 子菜单的入口项：点击或悬停后展开二级菜单，右侧固定带一个 ChevronRight 箭头。 箭头写死在组件内而非交给插槽，是为了保证全站「有下级」的视觉提示一致； |
| [YdDropdownMenuTrigger](./YdDropdownMenuTrigger.md) | - |
| [YdDropdownRadioMenu](./YdDropdownRadioMenu.md) | - |
| [YdEllipsis](./YdEllipsis.md) | eslint-disable |
| [YdEmpty](./YdEmpty.md) | - |
| [YdEmptyState](./YdEmptyState.md) | 图标区 |
| [YdEntityCard](./YdEntityCard.md) | 多选框（右上角绝对定位） |
| [YdExpandableArrow](./YdExpandableArrow.md) | 可展开箭头：点击切换展开态并旋转指示箭头，用于展开/收起区域。 用 div + role="button" 而非 button 元素，是为了能自由承载任意行内内容而不 |
| [YdFieldset](./YdFieldset.md) | - |
| [YdFileUpload](./YdFileUpload.md) | ========== 拖拽区域（text 模式 + draggable） ========== |
| [YdFloatButton](./YdFloatButton.md) | - |
| [YdFloatButtonGroup](./YdFloatButtonGroup.md) | 按钮组内容 |
| [YdFloatLabel](./YdFloatLabel.md) | - |
| [YdForm](./YdForm.md) | 提交 loading 遮罩 |
| [YdFormControl](./YdFormControl.md) | - |
| [YdFormDescription](./YdFormDescription.md) | 字段说明文字：渲染为 p 并带上由 useFormField 生成的 formDescriptionId。 这个 id 是 aria-describedby 的拼图之一，组件本身不负责关联， |
| [YdFormItem](./YdFormItem.md) | 单个字段的上下文提供者：生成唯一 id 并通过 FORM_ITEM_INJECTION_KEY 向下注入。 用 useId() 而不是自己递增计数器，是为了在 SSR 下服务端与客户端得到一致的 id， |
| [YdFormLabel](./YdFormLabel.md) | 字段标签：自动把 for 指向本字段控件的 id，从而无需手写 for / id 配对。 peer-disabled 相关类名让标签能跟随相邻控件的禁用态变灰 —— |
| [YdFormList](./YdFormList.md) | YdFormList —— 声明式动态字段列表容器（对标 AntD Form.List）。 <p>在 vee-validate Form 上下文中使用，通过 default 插槽暴露： |
| [YdFormMessage](./YdFormMessage.md) | 异步校验 loading 态 |
| [YdFullScreen](./YdFullScreen.md) | 全屏切换按钮：请求进入 / 退出浏览器全屏，并在图标上反映当前状态。 挂载时会重新读取一次全屏状态（含 webkit / moz / ms 前缀）：通过 F11 等方式 |
| [YdGlobalSearchPanel](./YdGlobalSearchPanel.md) | 搜索输入 |
| [YdHelpTooltip](./YdHelpTooltip.md) | 「帮助说明」场景的固化用法：默认渲染一个 CircleHelp 问号图标作为触发器， 外部可通过 trigger 插槽替换为任意元素。 |
| [YdHoverCard](./YdHoverCard.md) | - |
| [YdHoverCardContent](./YdHoverCardContent.md) | 悬停卡片的浮层内容：经 Portal 挂到 body，避免被父级的 overflow 裁剪。 sideOffset 默认 4px —— 触发器与浮层之间需要留出间隙， |
| [YdHoverCardSmart](./YdHoverCardSmart.md) | 悬停卡片：鼠标悬停触发器时浮出详情卡片。 用于「补充说明但不打断当前操作」的场景（如用户名悬停展示资料）， |
| [YdHoverCardTrigger](./YdHoverCardTrigger.md) | - |
| [YdIcon](./YdIcon.md) | 通用图标渲染器：按传入值的类型自动选择渲染方式。 同一组件兼容四种输入——Vue 组件直接渲染、http(s) 链接渲染为 img、 |
| [YdIconButton](./YdIconButton.md) | 图标按钮：只放图标的方形按钮，可选附带 tooltip。 图标按钮没有可见文案，必须给出无障碍名称；因此提供了 tooltip 插槽， |
| [YdIconPicker](./YdIconPicker.md) | 触发器 |
| [YdImage](./YdImage.md) | 加载占位 |
| [YdInfiniteScroll](./YdInfiniteScroll.md) | 内容区 |
| [YdInput](./YdInput.md) | 有 prefix/suffix 时使用包裹容器 |
| [YdInputAddon](./YdInputAddon.md) | - |
| [YdInputGroup](./YdInputGroup.md) | - |
| [YdInputMask](./YdInputMask.md) | - |
| [YdInputNumber](./YdInputNumber.md) | - |
| [YdInputOtp](./YdInputOtp.md) | 分隔符 slot |
| [YdInputPassword](./YdInputPassword.md) | 密码输入框：在普通输入框上补充明文切换与强度提示。 强度提示默认关闭，仅在 passwordStrength 为真时渲染 —— 校验规则本身由业务定义， |
| [YdInputTags](./YdInputTags.md) | Tag 列表 |
| [YdLabel](./YdLabel.md) | 通用标签：转发 radix YdLabel 的 props，并统一字号、行高与禁用态表现。 peer-disabled 类让标签能感知同级控件的禁用状态； |
| [YdLink](./YdLink.md) | - |
| [YdList](./YdList.md) | 主体 |
| [YdLoading](./YdLoading.md) | 面板级加载遮罩：绝对定位铺满父容器，用于卡片、表格等局部区域，并支持在转圈下方显示文案。 minLoadingTime 是本组件的关键设计 —— 请求过快时遮罩一闪而过反而造成视觉抖动， |
| [YdLoadingBar](./YdLoadingBar.md) | 确定性进度 |
| [YdLogo](./YdLogo.md) | - |
| [YdMegaMenu](./YdMegaMenu.md) | 顶部导航 |
| [YdMention](./YdMention.md) | 下拉候选 |
| [YdMenu](./YdMenu.md) | 导航菜单便利性封装 —— 配置式 options 用法。 用法： |
| [YdMenubar](./YdMenubar.md) | 分组标题 |
| [YdMessage](./YdMessage.md) | - |
| [YdMiniChart](./YdMiniChart.md) | 渐变填充定义 |
| [YdMonthPanel](./YdMonthPanel.md) | - |
| [YdNotification](./YdNotification.md) | Notification 单条通知卡片：标题 + 描述 + 级别图标的浮层条目。 支持： |
| [YdNotificationContainer](./YdNotificationContainer.md) | Notification 全局容器：按 position 分组渲染 YdNotification 子项。 作为 Notification 浮层命令式 API 的显示层，消费 useNotification 注入的 messages， |
| [YdNumberField](./YdNumberField.md) | 数字输入框的容器：转发 radix NumberFieldRoot 的 props 与 emits（值、步进、格式化等）。 用 grid gap-1.5 统一内部间距，让「标签 + 输入区 + 提示」的纵向节奏与表单其它字段对齐； |
| [YdNumberFieldContent](./YdNumberFieldContent.md) | 数字输入框的定位容器：为绝对定位的增减按钮提供 relative 参照系，并按按钮存在与否调整输入框内边距。 内边距用 has-[[data-slot=decrement]] / has-[[data-slot=increment]] 选择器判定， |
| [YdNumberFieldDecrement](./YdNumberFieldDecrement.md) | 数字输入框的减小按钮：绝对定位在输入区左侧，默认图标为 Minus。 打上 data-slot="decrement" 是给 YdNumberFieldContent 的选择器用的 —— |
| [YdNumberFieldIncrement](./YdNumberFieldIncrement.md) | 数字输入框的增大按钮：绝对定位在输入区右侧，默认图标为 Plus。 与减小按钮成对出现是常态，但两者独立可用： |
| [YdNumberFieldInput](./YdNumberFieldInput.md) | 数字输入框本体：文本居中对齐，因为左右已被增减按钮占据，居左会显得偏向一侧。 打上 data-slot="input" 供 YdNumberFieldContent 定位内边距； |
| [YdOption](./YdOption.md) | YdOption = YdSelectItem 命名 alias。 推荐用法： |
| [YdOrderList](./YdOrderList.md) | 控制栏 |
| [YdOrganizationChart](./YdOrganizationChart.md) | 根节点 |
| [YdOrgChart](./YdOrgChart.md) | 节点图标只接受 safeIconHtml 白名单内的单根 svg/i/span/em 标记， 事件属性与危险协议已在守卫中拒绝，故下方 v-html 注入面由白名单收敛 |
| [YdPageHeader](./YdPageHeader.md) | 顶部行：返回 / 面包屑 / extra |
| [YdPagination](./YdPagination.md) | 总数 |
| [YdPaginationEllipsis](./YdPaginationEllipsis.md) | 分页器中的页码省略占位：代表被折叠的页码区间，不可点击。 固定为 32px 见方（size-8），与相邻页码按钮保持等高， |
| [YdPaginationFirst](./YdPaginationFirst.md) | 分页器的「回到首页」按钮：默认开启 asChild，把 radix 的行为套到 YdButton 上。 asChild 默认为 true 是这里的关键 —— 若渲染成 radix 自带的 button， |
| [YdPaginationLast](./YdPaginationLast.md) | 分页器的「跳到末页」按钮：默认开启 asChild，把 radix 的行为套到 YdButton 上。 与首页按钮同理：外观交给 YdButton，radix 只提供行为与到达边界后的禁用态， |
| [YdPaginationNext](./YdPaginationNext.md) | 分页器的「下一页」按钮：默认开启 asChild，外观由 YdButton 的 outline 变体提供。 处于末页时由 radix 自动置为 disabled， |
| [YdPaginationPrev](./YdPaginationPrev.md) | 分页器的「上一页」按钮：默认开启 asChild，外观由 YdButton 的 outline 变体提供。 处于首页时由 radix 自动置为 disabled，边界状态由组件内部托管， |
| [YdParagraph](./YdParagraph.md) | 编辑模式 |
| [YdPickList](./YdPickList.md) | ===== 双栏主体 ===== |
| [YdPinInput](./YdPinInput.md) | 验证码/口令输入的容器：转发 radix PinInputRoot 的 props 与 emits。 自动聚焦、退格回跳、粘贴分发等键盘行为全部由 radix 托管， |
| [YdPinInputGroup](./YdPinInputGroup.md) | 验证码输入的分格容器：把 YdPinInputInput 组织成一组。 基于 Primitive 而非固定 div，是为了在需要给整组加语义（如 role=group） |
| [YdPinInputInput](./YdPinInputInput.md) | 验证码输入的单个格子：只接受一位字符，宽度固定、文本居中。 相邻格子共享边框（border-y + border-r + first:border-l）而不是各自画一圈， |
| [YdPinInputSeparator](./YdPinInputSeparator.md) | - |
| [YdPinInputSmart](./YdPinInputSmart.md) | 定长验证码输入：分格输入并在填满后一次性抛出完整值。 用于短信 / 邮箱验证码这类定长码场景；分格呈现比单个长输入框更易核对， |
| [YdPopconfirm](./YdPopconfirm.md) | 箭头 |
| [YdPopover](./YdPopover.md) | - |
| [YdPopoverContent](./YdPopoverContent.md) | 浮层内容：经 Portal 挂到 body，默认居中对齐、与触发器保持 4px 间距。 关闭 inheritAttrs 并手动把 $attrs 展开到 YdPopoverContent 上， |
| [YdPopoverSmart](./YdPopoverSmart.md) | YdPopoverSmart 的一体化封装：把 ydsz-vue 的 PopoverRoot / Trigger / Content 三段合成单个组件， 调用方只需给 trigger 与默认两个插槽即可得到定位与样式完备的浮层。 |
| [YdPopoverTrigger](./YdPopoverTrigger.md) | - |
| [YdProgress](./YdProgress.md) | - |
| [YdProgressCircle](./YdProgressCircle.md) | 轨道 |
| [YdProgressDashboard](./YdProgressDashboard.md) | 轨道 |
| [YdProTable](./YdProTable.md) | ==================================================== |
| [YdQrCode](./YdQrCode.md) | - |
| [YdQrCodePro](./YdQrCodePro.md) | 二维码主体 + Logo 覆盖层 |
| [YdQuarterPanel](./YdQuarterPanel.md) | - |
| [YdQuickCreateButton](./YdQuickCreateButton.md) | 菜单项（从下往上展开） |
| [YdRadioGroup](./YdRadioGroup.md) | 单选组的容器：转发 radix RadioGroupRoot 的 props 与 emits。 用 grid gap-2 固定组内间距，使选项在表单中与其它字段的纵向节奏一致； |
| [YdRadioGroupItem](./YdRadioGroupItem.md) | 单选按钮本体：内部固定渲染 RadioGroupIndicator 作为选中标记。 外观用 aspect-square + h-4 w-4 定尺而不是靠内容撑开， |
| [YdRangePicker](./YdRangePicker.md) | 触发器 |
| [YdRate](./YdRate.md) | 背景空星 |
| [YdRenderContent](./YdRenderContent.md) | 把「内容」这一概念收敛成统一入口：content 同时接受组件、渲染函数与普通字符串， 让上层（表格列、菜单项、提示文案）不必各自判断类型再分支渲染。 |
| [YdResizableHandle](./YdResizableHandle.md) | 可拖拽的分栏手柄：转发 radix SplitterResizeHandle 的 props 与 emits。 命中区域比可见线条宽得多（after 伪元素左右各扩 1px 之外的宽度）， |
| [YdResizablePanelGroup](./YdResizablePanelGroup.md) | 可拖拽分栏的容器：转发 radix SplitterGroup 的 props 与 emits。 方向由 data-panel-group-direction 决定（横排 / 竖排）， |
| [YdResult](./YdResult.md) | 图标 |
| [YdScrollArea](./YdScrollArea.md) | 自定义滚动区域的容器：组合 Root / Viewport / Corner，并对外暴露滚动事件。 同时提供 onScroll 与 viewportProps 两个入口： |
| [YdScrollbar](./YdScrollbar.md) | 带滚动边界阴影的滚动容器：在 YdScrollArea 之上叠加四边渐变阴影， 用视觉暗示「还有内容可滚」，避免用户误以为列表已经到底。 |
| [YdScrollBar](./YdScrollBar.md) | 滚动区域的滚动条：默认纵向，通过 orientation 切换横竖两套尺寸与内边距。 加 touch-none 是移动端的关键 —— 否则浏览器会把滚动条上的触摸判定为页面滚动手势， |
| [YdSegmented](./YdSegmented.md) | - |
| [YdSelect](./YdSelect.md) | - |
| [YdSelectContent](./YdSelectContent.md) | 选择器的下拉面板：经 Portal 挂到 body，默认 position=popper。 用 popper 而非 item-aligned，是因为面板需要相对触发器定位并可翻转避让； |
| [YdSelectGroup](./YdSelectGroup.md) | 选择器中的选项分组：与 YdSelectLabel 配合使用，把长列表按语义切成若干段。 radix 会把分组与标签做 aria 关联，因此标签必须放在分组内部， |
| [YdSelectItem](./YdSelectItem.md) | 选择器中的单个选项：内部固定渲染 YdSelectItemText 与 SelectItemIndicator。 右侧预留 pr-8 给选中标记，避免长文本被图标压住； |
| [YdSelectItemText](./YdSelectItemText.md) | - |
| [YdSelectLabel](./YdSelectLabel.md) | 选项分组的标题：作为分组的无障碍名称，通常为弱化小字。 必须放在 YdSelectGroup 内部才能被 radix 正确关联； |
| [YdSelectScrollDownButton](./YdSelectScrollDownButton.md) | 选项列表底部的滚动按钮：列表可继续向下滚动时由 radix 自动显示。 显隐完全由 radix 判断溢出状态，调用方既不需要传参也不需要控制显示， |
| [YdSelectScrollUpButton](./YdSelectScrollUpButton.md) | 选项列表顶部的滚动按钮：列表上方还有内容时由 radix 自动显示。 与向下按钮成对提供，用于在有限高度的面板里提示「还有更多选项」； |
| [YdSelectSeparator](./YdSelectSeparator.md) | 选项之间的分隔线：用于区分不同性质的选项（如「常用」与「全部」）。 左右各取 -mx-1 的负外边距，让分隔线铺满面板的内容宽度， |
| [YdSelectSmart](./YdSelectSmart.md) | 多选：标签 + 折叠计数 |
| [YdSelectTrigger](./YdSelectTrigger.md) | 选择器的触发器：展示当前选中项文本，右侧固定带下拉箭头。 [&>span]:line-clamp-1 是必要的 —— 长选项会把触发器撑高， |
| [YdSelectValue](./YdSelectValue.md) | - |
| [YdSeparator](./YdSeparator.md) | 分隔线：按 orientation 切换横竖两种尺寸，可选在中间带一段文字。 带文字时以相对定位叠加一个居中块并留出左右内边距， |
| [YdSettingsFloatButton](./YdSettingsFloatButton.md) | 操作菜单（从下往上展开） |
| [YdSheet](./YdSheet.md) | - |
| [YdSheetClose](./YdSheetClose.md) | - |
| [YdSheetContent](./YdSheetContent.md) | 抽屉的内容区：负责挂载位置、遮罩、方位动画与 opened / closed / close 事件。 appendTo 默认 body 而不是当前 DOM 位置，避免被父级的 overflow / transform 裁剪； |
| [YdSheetDescription](./YdSheetDescription.md) | 抽屉的说明文字：会被 radix 注册为 aria-describedby 的目标。 抽屉常用于承载表单或详情，说明文字是读屏用户进入后的第一段有效信息， |
| [YdSheetFooter](./YdSheetFooter.md) | 抽屉底部的操作区：按钮右对齐，窄屏时反向竖排。 flex-row + flex-col-reverse 的组合让「次要 / 主要」按 DOM 顺序书写、 |
| [YdSheetHeader](./YdSheetHeader.md) | 抽屉顶部的标题区：纵向排布标题与说明，窄屏居中、宽屏左对齐。 居中到左对齐的断点与抽屉宽度（3/4 屏）相配合： |
| [YdSheetTitle](./YdSheetTitle.md) | 抽屉的标题：radix 会将其注册为 aria-labelledby 的目标。 不可省略 —— 缺少标题的抽屉在读屏里只会播报「对话框」， |
| [YdSheetTrigger](./YdSheetTrigger.md) | - |
| [YdSidebar](./YdSidebar.md) | - |
| [YdSkeleton](./YdSkeleton.md) | 段落模式：多行文本骨架 |
| [YdSkeletonCard](./YdSkeletonCard.md) | 顶部图片 |
| [YdSkeletonDetail](./YdSkeletonDetail.md) | 顶部标题 |
| [YdSkeletonGroup](./YdSkeletonGroup.md) | - |
| [YdSkeletonList](./YdSkeletonList.md) | 左侧圆形头像占位 |
| [YdSlider](./YdSlider.md) | - |
| [YdSpace](./YdSpace.md) | - |
| [YdSpin](./YdSpin.md) | 全屏模式 |
| [YdSpineText](./YdSpineText.md) | - |
| [YdSpinner](./YdSpinner.md) | 全屏级加载指示器：铺满父容器并加背景模糊，用于页面或大区块的整体加载态。 与 loading 共用同一套延迟策略：spinning 变为 true 后先等 minLoadingTime（默认 50ms）， |
| [YdSplitButton](./YdSplitButton.md) | 主按钮区域 |
| [YdSplitter](./YdSplitter.md) | - |
| [YdStatCard](./YdStatCard.md) | 头部：标题 + 图标 |
| [YdStatistic](./YdStatistic.md) | - |
| [YdStatusBadge](./YdStatusBadge.md) | - |
| [YdStepItem](./YdStepItem.md) | 左侧：图标 + 连接线 |
| [YdStepPanel](./YdStepPanel.md) | - |
| [YdStepper](./YdStepper.md) | ========== 步骤条头部 ========== |
| [YdSteps](./YdSteps.md) | - |
| [YdSwitch](./YdSwitch.md) | 开关：转发 radix SwitchRoot 的 props 与 emits，内部固定渲染 SwitchThumb 作为滑块。 状态色由 data-state=checked / unchecked 驱动，而不是绑定 v-model 后手动切换类 —— |
| [YdTable](./YdTable.md) | 加载遮罩 |
| [YdTableBody](./YdTableBody.md) | - |
| [YdTableCaption](./YdTableCaption.md) | - |
| [YdTableCell](./YdTableCell.md) | - |
| [YdTableColumn](./YdTableColumn.md) | 无可见模板：列定义由父级 YdTable 收集后统一渲染 |
| [YdTableColumnGroup](./YdTableColumnGroup.md) | 无可见模板：列组定义由父级 YdTable 收集后统一渲染 |
| [YdTableEmpty](./YdTableEmpty.md) | - |
| [YdTableFooter](./YdTableFooter.md) | - |
| [YdTableHead](./YdTableHead.md) | - |
| [YdTableHeader](./YdTableHeader.md) | - |
| [YdTableRow](./YdTableRow.md) | - |
| [YdTabPane](./YdTabPane.md) | 便利性 wrapper：渲染为 YdTabsTrigger，label 和 name 只声明一次。推荐与 YdTabsContent 配对使用。 |
| [YdTabs](./YdTabs.md) | - |
| [YdTabsContent](./YdTabsContent.md) | 标签页的内容面板：与 YdTabsTrigger 通过 value 配对，只有激活项被渲染。 mt-2 的间距写在这里而不是面板内部，是为了让内容与标签栏的距离在不同面板间保持一致； |
| [YdTabsList](./YdTabsList.md) | 标签栏：承载一组 YdTabsTrigger，并提供底部灰色轨道作为未激活态的背景。 固定高度 h-9 与内边距 p-1，让激活项的高亮块比轨道略小一圈， |
| [YdTabsPro](./YdTabsPro.md) | 标签栏 |
| [YdTabsTrigger](./YdTabsTrigger.md) | 标签页的切换按钮：激活态由 radix 的 data-state=active 驱动。 whitespace-nowrap 是必要的 —— 标签文字换行会把标签栏撑高， |
| [YdTag](./YdTag.md) | - |
| [YdTagCheckable](./YdTagCheckable.md) | 可选标签 —— 支持 v-model:checked 双向绑定。 用法： |
| [YdText](./YdText.md) | 编辑中：contenteditable div |
| [YdTextarea](./YdTextarea.md) | 字符计数 |
| [YdThemeEditor](./YdThemeEditor.md) | - |
| [YdThemeScope](./YdThemeScope.md) | - |
| [YdTimeline](./YdTimeline.md) | pending 占位 |
| [YdTimelineItem](./YdTimelineItem.md) | 左侧：圆点 + 连接线 |
| [YdTimelinePro](./YdTimelinePro.md) | 时间轴 Pro——带 alternate / ghost 增强模式。 alternate 模式下，内容项自动在时间轴左右交替排列。 |
| [YdTimePicker](./YdTimePicker.md) | 触发器 |
| [YdTitle](./YdTitle.md) | - |
| [YdToast](./YdToast.md) | Toast 单条通知组件：渲染一条带图标、标题、内容的轻量通知卡片。 支持： |
| [YdToastContainer](./YdToastContainer.md) | Toast 全局容器：按 position 分组渲染 YdToast 子项。 作为 Toast 的显示层，消费 useToast 注入的 messages， |
| [YdToggle](./YdToggle.md) | 切换按钮：在 radix YdToggle 之上套用 toggleVariants 的 variant / size 变体。 size 与 variant 要从 props 中单独摘出再转发， |
| [YdToggleGroup](./YdToggleGroup.md) | 切换按钮组的容器：把 variant / size 通过 provide 下发给组内所有项。 走 provide 而不是逐个 prop 传递，是为了让调用方只在组上写一次尺寸与外观， |
| [YdToggleGroupItem](./YdToggleGroupItem.md) | 切换按钮组中的一项：从 toggleGroup 上下文取 variant / size，自身 props 优先。 变体取值先从 inject 的上下文中取、再与本地 props 合并， |
| [YdToolbar](./YdToolbar.md) | - |
| [YdTooltip](./YdTooltip.md) | - |
| [YdTooltipContent](./YdTooltipContent.md) | YdTooltipContent Vue 组件 - 现代化提示样式 |
| [YdTooltipProvider](./YdTooltipProvider.md) | - |
| [YdTooltipSmart](./YdTooltipSmart.md) | YdTooltipSmart 的组合封装：内部自带 YdTooltipProvider，因此调用方不必再手动包一层 Provider。 对外只暴露高频的四个入口：trigger 插槽承载触发元素、默认插槽承载浮层内容， |
| [YdTooltipTrigger](./YdTooltipTrigger.md) | - |
| [YdTour](./YdTour.md) | YdTour —— 漫游引导主控制器。 对标 EP Tour / ANT Tour 的完整引导能力： |
| [YdTourMask](./YdTourMask.md) | Spotlight cutout: 巨大的 box-shadow 覆盖遮罩层，仅在目标区域透出透明 |
| [YdTourStep](./YdTourStep.md) | 右上角关闭按钮 |
| [YdTransfer](./YdTransfer.md) | 左侧：可选列表 |
| [YdTreeSelect](./YdTreeSelect.md) | 多选：标签 + 折叠计数 |
| [YdTreeTable](./YdTreeTable.md) | =============================================== |
| [YdTypography](./YdTypography.md) | - |
| [YdUpload](./YdUpload.md) | text 模式：拖拽区域 |
| [YdUploadItem](./YdUploadItem.md) | text 模式 |
| [YdVCascader](./YdVCascader.md) | 触发器 |
| [YdVirtualList](./YdVirtualList.md) | spacer 撑出总高度，生成符合内容比例的滚动条 |
| [YdVirtualTable](./YdVirtualTable.md) | 固定表头 |
| [YdVTree](./YdVTree.md) | 虚拟滚动模式：仅渲染可见节点 |
| [YdVTreeSearch](./YdVTreeSearch.md) | 搜索框 |
| [YdWatermark](./YdWatermark.md) | - |
| [YdYearPanel](./YdYearPanel.md) | 十年导航 |
