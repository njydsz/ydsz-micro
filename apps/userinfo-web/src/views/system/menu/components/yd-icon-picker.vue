<!--
 * 图标选择器组件
 *
 * <p>提供可视化的图标选择功能，支持搜索过滤、网格展示、点击选择。
 *
 * @path apps\userinfo-web\src\views\system\menu\components\yd-icon-picker.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
/**
 * 图标选择器
 * <p>基于 lucide 图标库，提供可视化图标选择能力。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import {
  YdButton,
  YdDialog,
  YdDialogContent,
  YdDialogFooter,
  YdDialogHeader,
  YdDialogTitle,
  YdInput,
} from '@ydsz-core/ydsz-ui';
import { computed, ref } from 'vue';

import { showToast } from '@ydsz/notification';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

defineOptions({ name: 'YdIconPicker' });

const emit = defineEmits<{
  select: [icon: string];
  close: [];
}>();

/** 弹窗可见性 */
const visible = ref(false);

/** 搜索关键词 */
const searchKeyword = ref('');

/** 当前选中图标 */
const selectedIcon = ref('');

/**
 * 常用 lucide 图标列表。
 *
 * @remarks
 * 仅登记 lucide 图标名；展示名/搜索关键词由 `icon.<slug>` 词条按当前语种解析
 * （词条源：`locales/langs/{locale}/icons.json`）。
 */
const ICON_LIST: string[] = [
  'lucide:home',
  'lucide:users',
  'lucide:user',
  'lucide:settings',
  'lucide:settings-2',
  'lucide:shield-check',
  'lucide:shield-alert',
  'lucide:menu',
  'lucide:folder',
  'lucide:file-text',
  'lucide:database',
  'lucide:server',
  'lucide:monitor',
  'lucide:bar-chart',
  'lucide:pie-chart',
  'lucide:activity',
  'lucide:mail',
  'lucide:message-square',
  'lucide:bell',
  'lucide:calendar',
  'lucide:clock',
  'lucide:history',
  'lucide:search',
  'lucide:filter',
  'lucide:edit',
  'lucide:trash',
  'lucide:plus',
  'lucide:minus',
  'lucide:check',
  'lucide:x',
  'lucide:chevron-down',
  'lucide:chevron-right',
  'lucide:arrow-up',
  'lucide:arrow-down',
  'lucide:refresh-cw',
  'lucide:download',
  'lucide:upload',
  'lucide:share',
  'lucide:link',
  'lucide:globe',
  'lucide:map',
  'lucide:map-pin',
  'lucide:phone',
  'lucide:video',
  'lucide:image',
  'lucide:music',
  'lucide:camera',
  'lucide:printer',
  'lucide:cloud',
  'lucide:hard-drive',
  'lucide:cpu',
  'lucide:wifi',
  'lucide:bluetooth',
  'lucide:battery',
  'lucide:lock',
  'lucide:unlock',
  'lucide:key',
  'lucide:key-round',
  'lucide:log-in',
  'lucide:log-out',
  'lucide:user-plus',
  'lucide:user-minus',
  'lucide:user-check',
  'lucide:building',
  'lucide:building-2',
  'lucide:factory',
  'lucide:store',
  'lucide:shopping-cart',
  'lucide:credit-card',
  'lucide:wallet',
  'lucide:receipt',
  'lucide:package',
  'lucide:truck',
  'lucide:plane',
  'lucide:ship',
  'lucide:train',
  'lucide:car',
  'lucide:bike',
  'lucide:footprints',
  'lucide:compass',
  'lucide:navigation',
  'lucide:anchor',
  'lucide:flag',
  'lucide:award',
  'lucide:trophy',
  'lucide:medal',
  'lucide:star',
  'lucide:heart',
  'lucide:thumbs-up',
  'lucide:thumbs-down',
  'lucide:eye',
  'lucide:eye-off',
  'lucide:bookmark',
  'lucide:tag',
  'lucide:tags',
  'lucide:folder-open',
  'lucide:folder-plus',
  'lucide:file-plus',
  'lucide:file-minus',
  'lucide:clipboard',
  'lucide:copy',
  'lucide:clipboard-check',
  'lucide:scissors',
  'lucide:rotate-cw',
  'lucide:maximize',
  'lucide:minimize',
  'lucide:expand',
  'lucide:shrink',
  'lucide:move',
  'lucide:cursor',
  'lucide:mouse-pointer',
  'lucide:table',
  'lucide:layout',
  'lucide:layout-grid',
  'lucide:layout-list',
  'lucide:sidebar',
  'lucide:panel-left',
  'lucide:panel-right',
  'lucide:panel-top',
  'lucide:panel-bottom',
  'lucide:more-horizontal',
  'lucide:more-vertical',
  'lucide:grid',
  'lucide:grid-3x3',
  'lucide:list',
  'lucide:check-square',
  'lucide:square',
  'lucide:circle',
  'lucide:triangle',
  'lucide:hexagon',
  'lucide:pentagon',
  'lucide:octagon',
  'lucide:alarm-clock',
  'lucide:stopwatch',
  'lucide:timer',
  'lucide:hourglass',
  'lucide:sun',
  'lucide:moon',
  'lucide:cloud-sun',
  'lucide:cloud-moon',
  'lucide:cloud-rain',
  'lucide:cloud-snow',
  'lucide:cloud-lightning',
  'lucide:wind',
  'lucide:thermometer',
  'lucide:droplets',
  'lucide:flame',
  'lucide:zap',
  'lucide:atom',
  'lucide:dna',
  'lucide:microscope',
  'lucide:telescope',
  'lucide:rocket',
  'lucide:satellite',
  'lucide:radar',
  'lucide:radio',
  'lucide:antenna',
  'lucide:signal',
  'lucide:tower-control',
  'lucide:briefcase',
  'lucide:graduation-cap',
  'lucide:book',
  'lucide:book-open',
  'lucide:library',
  'lucide:newspaper',
  'lucide:scroll',
  'lucide:scroll-text',
  'lucide:pen',
  'lucide:pen-tool',
  'lucide:pencil',
  'lucide:highlighter',
  'lucide:marker',
  'lucide:palette',
  'lucide:brush',
  'lucide:eraser',
  'lucide:ruler',
  'lucide:calculator',
  'lucide:abacus',
  'lucide:brain',
  'lucide:lightbulb',
  'lucide:target',
  'lucide:bulb',
  'lucide:plug',
  'lucide:power',
  'lucide:toggle-left',
  'lucide:webhook',
  'lucide:workflow',
  'lucide:git-branch',
  'lucide:git-commit',
  'lucide:git-merge',
  'lucide:git-pull-request',
  'lucide:code',
  'lucide:code-2',
  'lucide:terminal',
  'lucide:bug',
  'lucide:blocks',
  'lucide:puzzle',
  'lucide:container',
  'lucide:layers',
  'lucide:layer',
  'lucide:component',
  'lucide:shapes',
  'lucide:box',
  'lucide:cube',
  'lucide:briefcase-business',
  'lucide:receipt-text',
  'lucide:wallet-cards',
  'lucide:coins',
  'lucide:banknote',
  'lucide:landmark',
  'lucide:scale',
  'lucide:gavel',
  'lucide:hammer',
  'lucide:wrench',
  'lucide:shovel',
  'lucide:pickaxe',
  'lucide:construction',
  'lucide:traffic-cone',
  'lucide:barrier-block',
  'lucide:fence',
  'lucide:door-open',
  'lucide:door-closed',
  'lucide:archive',
  'lucide:inbox',
  'lucide:send',
  'lucide:reply',
  'lucide:reply-all',
  'lucide:forward',
  'lucide:paperclip',
  'lucide:archive-restore',
  'lucide:archive-x',
  'lucide:file-check',
  'lucide:file-x',
  'lucide:file-warning',
  'lucide:file-question',
  'lucide:file-search',
  'lucide:file-code',
  'lucide:file-json',
  'lucide:file-cog',
  'lucide:file-spreadsheet',
  'lucide:file-type',
  'lucide:presentation',
  'lucide:projector',
  'lucide:calendar-check',
  'lucide:calendar-clock',
  'lucide:calendar-days',
  'lucide:calendar-heart',
  'lucide:calendar-off',
  'lucide:calendar-plus',
  'lucide:calendar-search',
  'lucide:calendar-x',
  'lucide:clock-1',
  'lucide:clock-12',
  'lucide:alarm-check',
  'lucide:alarm-minus',
  'lucide:alarm-plus',
  'lucide:alarm-off',
  'lucide:bed',
  'lucide:bed-double',
  'lucide:bed-single',
  'lucide:bath',
  'lucide:shower-head',
  'lucide:toilet',
  'lucide:scissors-line-dashed',
  'lucide:bone',
  'lucide:apple',
  'lucide:beef',
  'lucide:coffee',
  'lucide:utensils',
  'lucide:wine',
  'lucide:beer',
  'lucide:cake',
  'lucide:cookie',
  'lucide:ice-cream',
  'lucide:pizza',
  'lucide:salad',
  'lucide:sandwich',
  'lucide:soup',
  'lucide:egg',
  'lucide:milk',
  'lucide:wheat',
  'lucide:bean',
  'lucide:plant',
  'lucide:tree-pine',
  'lucide:flower',
  'lucide:leaf',
  'lucide:mountain',
  'lucide:mountain-snow',
  'lucide:snowflake',
  'lucide:umbrella',
  'lucide:rainbow',
  'lucide:tornado',
  'lucide:volcano',
  'lucide:waves',
  'lucide:fish',
  'lucide:shrimp',
  'lucide:whale',
  'lucide:dolphin',
  'lucide:snail',
  'lucide:cat',
  'lucide:dog',
  'lucide:rabbit',
  'lucide:mouse',
  'lucide:spider',
  'lucide:ladybug',
  'lucide:bird',
  'lucide:squirrel',
  'lucide:turtle',
  'lucide:unicorn',
  'lucide:dragon',
  'lucide:dinosaur',
  'lucide:ghost',
  'lucide:alien',
  'lucide:robot',
  'lucide:gamepad',
  'lucide:gamepad-2',
  'lucide:dice-1',
  'lucide:club',
  'lucide:diamond',
  'lucide:spade',
  'lucide:chess',
  'lucide:crown',
  'lucide:gem',
  'lucide:ring',
  'lucide:shield',
  'lucide:sword',
  'lucide:swords',
  'lucide:axe',
  'lucide:bow-arrow',
  'lucide:shuriken',
  'lucide:fire-extinguisher',
  'lucide:first-aid-kit',
  'lucide:hard-hat',
  'lucide:life-buoy',
  'lucide:siren',
  'lucide:ambulance',
  'lucide:hospital',
  'lucide:stethoscope',
  'lucide:syringe',
  'lucide:pill',
  'lucide:tablets',
  'lucide:bandage',
  'lucide:ear',
  'lucide:foot',
  'lucide:hand',
  'lucide:heart-pulse',
  'lucide:lungs',
  'lucide:skull',
  'lucide:tooth',
  'lucide:baby',
  'lucide:person-standing',
  'lucide:accessibility',
  'lucide:wheelchair',
  'lucide:cane',
  'lucide:crutch',
  'lucide:monitor-speaker',
  'lucide:speaker',
  'lucide:headphones',
  'lucide:headphone',
  'lucide:mic',
  'lucide:mic-off',
  'lucide:volume',
  'lucide:volume-1',
  'lucide:volume-2',
  'lucide:volume-x',
  'lucide:play',
  'lucide:pause',
  'lucide:skip-back',
  'lucide:skip-forward',
  'lucide:repeat',
  'lucide:repeat-1',
  'lucide:shuffle',
  'lucide:disc',
  'lucide:disc-2',
  'lucide:disc-3',
  'lucide:album',
  'lucide:ticket',
  'lucide:ticket-check',
  'lucide:ticket-minus',
  'lucide:ticket-percent',
  'lucide:ticket-plus',
  'lucide:ticket-x',
  'lucide:ribbon',
  'lucide:rosette',
  'lucide:rosette-number',
  'lucide:sparkle',
  'lucide:sparkles',
  'lucide:party-popper',
  'lucide:popcorn',
  'lucide:cake-slice',
  'lucide:cup-soda',
  'lucide:martini',
  'lucide:clover',
  'lucide:shamrock',
  'lucide:cactus',
  'lucide:palmtree',
  'lucide:evergreen',
  'lucide:deciduous-tree',
  'lucide:seedling',
  'lucide:herb',
  'lucide:sprout',
  'lucide:vine',
  'lucide:watermelon',
  'lucide:melon',
  'lucide:cherry',
  'lucide:lemon',
  'lucide:banana',
  'lucide:pineapple',
  'lucide:mango',
  'lucide:peach',
  'lucide:pear',
  'lucide:strawberry',
  'lucide:blueberry',
  'lucide:grapes',
  'lucide:kiwi',
  'lucide:avocado',
  'lucide:broccoli',
  'lucide:carrot',
  'lucide:corn',
  'lucide:hot-pepper',
  'lucide:potato',
  'lucide:sweet-potato',
  'lucide:onion',
  'lucide:garlic',
  'lucide:mushroom',
  'lucide:peanut',
  'lucide:walnut',
  'lucide:hazelnut',
  'lucide:cashew',
  'lucide:almond',
  'lucide:pistachio',
  'lucide:chestnut',
  'lucide:soybean',
  'lucide:lentil',
  'lucide:pea',
  'lucide:chickpea',
  'lucide:rice',
  'lucide:oat',
  'lucide:barley',
  'lucide:rye',
  'lucide:quinoa',
  'lucide:flax',
  'lucide:hemp',
  'lucide:cotton',
  'lucide:silk',
  'lucide:wool',
  'lucide:leather',
  'lucide:rubber',
  'lucide:plastic',
  'lucide:glass',
  'lucide:metal',
  'lucide:wood',
  'lucide:stone',
  'lucide:brick',
  'lucide:concrete',
  'lucide:marble',
  'lucide:granite',
  'lucide:slate',
  'lucide:sand',
  'lucide:clay',
  'lucide:soil',
  'lucide:mud',
  'lucide:dust',
  'lucide:ash',
  'lucide:smoke',
  'lucide:steam',
  'lucide:fog',
  'lucide:mist',
  'lucide:dew',
  'lucide:frost',
  'lucide:ice',
  'lucide:snow',
  'lucide:hail',
  'lucide:sleet',
  'lucide:rain',
  'lucide:storm',
  'lucide:thunder',
  'lucide:lightning',
  'lucide:sunrise',
  'lucide:sunset',
  'lucide:twilight',
  'lucide:night',
  'lucide:galaxy',
  'lucide:universe',
  'lucide:planet',
  'lucide:astronaut',
  'lucide:magnet',
  'lucide:battery-charging',
  'lucide:battery-full',
  'lucide:battery-low',
  'lucide:battery-medium',
  'lucide:battery-warning',
  'lucide:cable',
  'lucide:outlet',
  'lucide:light-switch',
  'lucide:fan',
  'lucide:air-conditioner',
  'lucide:heater',
  'lucide:thermostat',
  'lucide:fireplace',
  'lucide:chimney',
  'lucide:roof',
  'lucide:wall',
  'lucide:floor',
  'lucide:ceiling',
  'lucide:door',
  'lucide:window',
  'lucide:stairs',
  'lucide:elevator',
  'lucide:escalator',
  'lucide:ramp',
  'lucide:bridge',
  'lucide:tunnel',
  'lucide:road',
  'lucide:highway',
  'lucide:railroad',
  'lucide:subway',
  'lucide:tram',
  'lucide:bus',
  'lucide:taxi',
  'lucide:fire-truck',
  'lucide:police-car',
  'lucide:helicopter',
  'lucide:airplane',
  'lucide:jet',
  'lucide:ufo',
  'lucide:space-station',
  'lucide:moon-rover',
  'lucide:mars-rover',
  'lucide:observatory',
  'lucide:planetarium',
  'lucide:museum',
  'lucide:gallery',
  'lucide:theater',
  'lucide:cinema',
  'lucide:stadium',
  'lucide:arena',
  'lucide:pool',
  'lucide:beach',
  'lucide:island',
  'lucide:hill',
  'lucide:valley',
  'lucide:canyon',
  'lucide:cave',
  'lucide:desert',
  'lucide:forest',
  'lucide:jungle',
  'lucide:savanna',
  'lucide:tundra',
  'lucide:glacier',
  'lucide:iceberg',
  'lucide:ocean',
  'lucide:sea',
  'lucide:lake',
  'lucide:river',
  'lucide:stream',
  'lucide:waterfall',
  'lucide:spring',
  'lucide:well',
  'lucide:fountain',
  'lucide:pond',
  'lucide:swamp',
  'lucide:marsh',
  'lucide:bog',
  'lucide:fen',
  'lucide:mangrove',
  'lucide:coral',
  'lucide:reef',
  'lucide:kelp',
  'lucide:seaweed',
  'lucide:algae',
  'lucide:plankton',
  'lucide:shark',
  'lucide:seal',
  'lucide:sea-lion',
  'lucide:walrus',
  'lucide:otter',
  'lucide:beaver',
  'lucide:platypus',
  'lucide:echidna',
  'lucide:kangaroo',
  'lucide:koala',
  'lucide:wombat',
  'lucide:possum',
  'lucide:opossum',
  'lucide:armadillo',
  'lucide:sloth',
  'lucide:anteater',
  'lucide:pangolin',
  'lucide:elephant',
  'lucide:mammoth',
  'lucide:rhinoceros',
  'lucide:hippopotamus',
  'lucide:giraffe',
  'lucide:camel',
  'lucide:llama',
  'lucide:alpaca',
  'lucide:vicuna',
  'lucide:deer',
  'lucide:elk',
  'lucide:moose',
  'lucide:reindeer',
  'lucide:caribou',
  'lucide:antelope',
  'lucide:gazelle',
  'lucide:impala',
  'lucide:wildebeest',
  'lucide:buffalo',
  'lucide:bison',
  'lucide:cow',
  'lucide:bull',
  'lucide:ox',
  'lucide:calf',
  'lucide:goat',
  'lucide:sheep',
  'lucide:lamb',
  'lucide:ram',
  'lucide:ewe',
  'lucide:pig',
  'lucide:boar',
  'lucide:hog',
  'lucide:warthog',
  'lucide:peccary',
  'lucide:horse',
  'lucide:stallion',
  'lucide:mare',
  'lucide:foal',
  'lucide:colt',
  'lucide:filly',
  'lucide:pony',
  'lucide:donkey',
  'lucide:mule',
  'lucide:zebra',
];

/** 过滤后的图标列表 */
interface IconItem {
  name: string;
  label: string;
}

/** 本地化展示名（词条见 locales/langs/{locale}/icons.json 的 icon 命名空间） */
function iconLabel(name: string): string {
  return t(`icon.${name.replace(/^lucide:/, '')}`);
}

/** 过滤后的图标列表 */
const filteredIcons = computed<IconItem[]>(() => {
  const keyword = searchKeyword.value.toLowerCase().trim();
  const all = ICON_LIST.map((name) => ({ name, label: iconLabel(name) }));
  if (!keyword) return all;
  return all.filter(
    (icon) =>
      icon.name.toLowerCase().includes(keyword) ||
      icon.label.toLowerCase().includes(keyword),
  );
});

/** 打开弹窗 */
function open(): void {
  visible.value = true;
  searchKeyword.value = '';
  selectedIcon.value = '';
}

/** 关闭弹窗 */
function close(): void {
  visible.value = false;
  emit('close');
}

/** 选择图标 */
function selectIcon(icon: { name: string; label: string }): void {
  selectedIcon.value = icon.name;
  emit('select', icon.name);
  showToast.success(t('business.menu.iconSelected', { label: icon.label }));
  close();
}

/** 清除选择 */
function clearSelection(): void {
  selectedIcon.value = '';
  emit('select', '');
  close();
}

defineExpose({ open, close });
</script>

<template>
  <YdDialog v-model:open="visible">
    <YdDialogContent class="max-w-[700px]">
      <YdDialogHeader>
        <YdDialogTitle>{{ t('business.menu.selectIcon') }}</YdDialogTitle>
      </YdDialogHeader>
      <div class="icon-picker">
        <!-- 搜索框 -->
        <div class="mb-4">
          <YdInput v-model="searchKeyword" :placeholder="t('business.menu.searchIconPlaceholder')" />
        </div>

        <!-- 图标网格 -->
        <div class="max-h-[400px] overflow-y-auto">
          <div class="grid grid-cols-8 gap-2 p-1">
            <div
              v-for="icon in filteredIcons"
              :key="icon.name"
              class="icon-item border-border-subtle flex cursor-pointer flex-col items-center justify-center rounded border p-2 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950"
              :class="{ 'border-blue-500 bg-blue-50 dark:bg-blue-950': selectedIcon === icon.name }"
              :title="t(icon.labelKey)"
              @click="selectIcon(icon)"
            >
              <span class="text-lg">{{ icon.name }}</span>
              <span class="text-muted-foreground mt-1 truncate text-xs">{{
                t(icon.labelKey)
              }}</span>
            </div>
          </div>
          <div v-if="filteredIcons.length === 0" class="text-muted-foreground py-8 text-center">
            {{ t('business.menu.noMatchingIcon') }}
          </div>
        </div>
      </div>

      <YdDialogFooter class="gap-2 sm:justify-between">
        <span class="text-muted-foreground text-sm">
          {{ t('business.menu.iconCount', { count: filteredIcons.length }) }}
        </span>
        <div class="flex gap-2">
          <YdButton size="sm" variant="ghost" @click="clearSelection">
            {{ t('business.menu.clearSelection') }}
          </YdButton>
          <YdButton size="sm" variant="outline" @click="close">
            {{ t('business.menu.cancel') }}
          </YdButton>
        </div>
      </YdDialogFooter>
    </YdDialogContent>
  </YdDialog>
</template>

<style scoped>
.icon-picker {
  min-height: 300px;
}

.icon-item {
  transition: all 0.2s ease;
}

.icon-item:hover {
  transform: scale(1.05);
}
</style>
