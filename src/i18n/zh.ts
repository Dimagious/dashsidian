/**
 * 简体中文 catalog。键名来自 en.ts；缺失的键会回退到英文，因此部分翻译也合法。
 *
 * 星期与月份名称刻意不在此处：它们来自 Obsidian 自带的 `moment`，已支持各语言。
 * 复数形式只需 other —— Intl.PluralRules("zh") 只返回 other。
 */
import type { Catalog } from "./en";

export const zh: Catalog = {
    "parse.emptyBlock": "这个块是空的。",
    "parse.yamlError": "无法解析 YAML：{message}",
    "parse.unknownKey": "未知键 \"{key}\"，已忽略。",
    "parse.unknownKeyGuess": "未知键 \"{key}\"。是否是 \"{guess}\"？",
    "parse.unknownKeyHint": "未知键 \"{key}\"。在这个块里它写作 \"{hint}\"。",

    "render.line": "第 {line} 行",
    "render.indexing": "Obsidian 仍在为笔记库建立索引，完成后这个块就会显示。",

    "bands.hasData": "有数据",
    "bands.from": "自 {min} 起",

    "duration.hours": "{value}小时",
    "duration.minutes": "{value}分",
    "duration.seconds": "{value}秒",

    "where.noSuchFolder": "`{folder}` 下没有任何笔记，下面的数字统计不到任何东西。请把 `source` 指向一个真实存在的文件夹。",
    "where.unreadable":
        "无法识别 `where: {where}`，已忽略，下面的数字未经过滤。应写成 `year = 2026`、`rating >= 4` 或 `tags contains books` 这样的形式。",
    "where.conjunction":
        "`where: {where}` 使用了不支持的 `or`，过滤已忽略，下面的数字未经过滤。若要求所有条件同时成立，请用 `and` 连接或写成列表，如 `[year = 2026, rating >= 4]`；若值本身含有这些词，请给值加引号。",
    "where.badCondition":
        "`where` 中的 `{condition}` 无法识别，因此整个过滤被忽略，下面的数字未经过滤。每个条件应形如 `year = 2026`、`rating >= 4` 或 `tags contains books`。",
    "where.badItem":
        "`where` 列出的 `{value}` 不是条件，因此整个过滤被忽略，下面的数字未经过滤。每一项应是一个条件，如 `year = 2026`。",
    "where.emptyList":
        "`where` 是空列表，过滤已忽略，下面的数字未经过滤。请写出条件如 `[year = 2026, rating >= 4]`，或删掉这个键。",
    "where.sourceNumber":
        "`source` 必须是文本形式的文件夹名，却得到 `{value}`，因此已忽略并读取了整个笔记库。请给文件夹名加引号，写成：`source: \"2024\"`。",
    "where.sourceNotText":
        "`source` 必须是一个文本形式的文件夹名，却得到 `{value}`，因此已忽略并读取了整个笔记库。请指定一个文件夹，如 `source: Journal`。",
    "where.tagNumber":
        "`tag` 必须是文本形式的标签名，却得到 `{value}`，因此已忽略并取消标签过滤。请给标签名加引号，写成：`tag: \"2024\"`。",
    "where.tagNotText":
        "`tag` 必须是一个文本形式的标签名，却得到 `{value}`，因此已忽略并取消标签过滤。请指定一个标签，如 `tag: book`。",

    "inherit.rootPeriodInvalid":
        "块根部的 `period` 应为 week、month、year、滚动窗口（如 30d）、note、某个周期（如 2026-W40），或起止日期，却得到 \"{value}\"。所有继承它的内容都将不经过滤地绘制。",
    "inherit.rootDateFieldUndated":
        "块根部的 `date_field`：为 {cards} 选中的笔记中，没有一篇在 \"{field}\" 中含有日期。",
    "inherit.blankSourceRoot":
        "块根部的 `source` 为空，因此读取整个笔记库。请指定文件夹；若本意就是整个库，请删掉这个键。",
    "inherit.blankTagRoot":
        "块根部的 `tag` 为空，因此不应用标签过滤。请指定标签；若本意就不按标签过滤，请删掉这个键。",
    "inherit.blankSource":
        "{card}：`source` 为空，因此读取整个笔记库，而不是块根部指定的文件夹。删掉这个键即可继承该文件夹。",
    "inherit.blankTag":
        "{card}：`tag` 为空，因此没有标签过滤，而不是继承块根部的标签。删掉这个键即可继承该标签。",
    "inherit.blankSourceNoRoot":
        "{card}：`source` 为空，因此读取整个笔记库。请指定文件夹；若本意就是整个库，请删掉这个键。",
    "inherit.blankTagNoRoot":
        "{card}：`tag` 为空，因此不应用标签过滤。请指定标签；若本意就不按标签过滤，请删掉这个键。",

    "tiles.empty": "没有可绘制的磁贴。应为 `items:` 或一个列表。",
    "tiles.dateFieldUnused": "{card}：没有 `period` 时 `date_field` 不起作用。",
    "tiles.dateFormatUnused": "{card}：没有 `period` 时 `date_format` 不起作用。",
    "tiles.selectionUnused": "{card}：`tag`、`where`、`period`、`date_field` 和 `date_format` 只适用于 `badge: count`。",
    "tiles.imageMissing": "{card}：未找到图片 \"{path}\"。",
    "tiles.imageUnsupported":
        "{card}：`image` 应为笔记库路径、`[[wikilink]]` 或 `https://` 网址，却得到 \"{value}\"。",
    "tiles.pathNumber":
        "{card}：`path` 必须是文本形式的笔记名或文件夹名，却得到 `{value}`，因此已忽略：磁贴不链接到任何地方，其上的 `badge: count` 也不会绘制。请给名字加引号，写成：`path: \"2024\"`。",
    "tiles.pathNotText":
        "{card}：`path` 必须是一个文本形式的笔记名或文件夹名，却得到 `{value}`，因此已忽略：磁贴不链接到任何地方，其上的 `badge: count` 也不会绘制。请指定一个笔记或文件夹，如 `path: Journal`。",

    "stats.empty": "没有可绘制的卡片。应为 `items:` 或一个列表。",
    "stats.unlabeledCard": "一张没有标签的卡片",
    "stats.unknownAgg": "{card}：未知的聚合方式 \"{agg}\"。可选：{available}。",
    "stats.unknownAggGuess": "{card}：未知的聚合方式 \"{agg}\"。是否是 \"{guess}\"？可选：{available}。",
    "stats.fieldRequired":
        "{card}：\"{agg}\" 聚合需要一个数字。请用 `field:` 指定一个属性字段。",
    "stats.fieldMissing":
        "{card}：选中的笔记中没有一篇含有 \"{field}\"。请检查字段名和 `source`。",
    "stats.fieldNotNumeric":
        "{card}：\"{field}\" 存的是文本或其他非数字值，也不是 `7h 30m` 这样的时长或复选框。若要统计它，请改用 `agg: count` 配合 `where: \"{field} contains ...\"`。",
    "stats.fieldListEmpty": "{card}：`field` 是空列表。请至少添加一个属性名。",
    "stats.fieldListInvalid": "{card}：`field` 的列表项必须是纯属性名，却得到 \"{value}\"。",
    "stats.fieldListDuplicate": "{card}：\"{field}\" 在 `field` 中被列出多次，只会统计一次。",
    "stats.badPrecision":
        "{card}：`precision` 应为 0 到 {max} 的整数，却得到 \"{value}\"。将按默认方式四舍五入。",
    "stats.streakKeysIgnored":
        "{card}：`at_least`、`at_most`、`days` 和 `skip_field` 只适用于 `agg: streak` 与 `agg: current_streak`，已忽略。",
    "stats.streakThresholdNeedsField":
        "{card}：`at_least` 和 `at_most` 需要一个 `field:` 来做累加比较。已忽略。",
    "stats.streakThresholdInvalid":
        "{card}：`{key}` 应为数字或 `7h 30m` 这样的时长，却得到 \"{value}\"。已忽略。",
    "stats.streakThresholdImpossible":
        "{card}：`at_least` 大于 `at_most`，没有哪一天能同时满足两者。连续天数为 0。",
    "stats.streakDaysInvalid": "{card}：`days` 应为 `all` 或 `weekdays`，却得到 \"{value}\"。将使用 `all`。",
    "stats.skipFieldInvalid": "{card}：`skip_field` 应为属性名，却得到 \"{value}\"。已忽略。",
    "stats.durationMixed":
        "{card}：\"{field}\" 混合了时长（\"{durationNote}\"）和普通数字（\"{plainNote}\"）。它们都会按分钟计，并以普通数字显示。",
    "stats.durationUnitIgnored":
        "{card}：`unit: {unit}` 已忽略。\"{field}\" 存的是时长，本身就带单位。",
    "stats.durationThresholdOnPlain":
        "{card}：`{key}: {value}` 是时长，但 \"{field}\" 存的是普通数字，将按分钟应用。",
    "stats.layoutInvalid": "`layout` 应为 cards 或 inline，却得到 \"{value}\"。将绘制卡片。",
    "stats.inlineColumnsIgnored": "`layout: inline` 只绘制一行，`columns` 不起作用。",
    "stats.inlineTrendHidden": "`layout: inline` 不绘制 `trend`：{cards}。请用 `layout: cards` 查看。",
    "stats.inlineSubHidden": "`layout: inline` 不显示 `sub`：{cards}。请用 `layout: cards` 查看。",
    "stats.inlineOriginHidden": "`layout: inline` 不显示 `origin`：{cards}。请用 `layout: cards` 查看。",
    "stats.originInvalid": "{card}：`origin` 应为 `note` 或 `date`，却得到 \"{value}\"。已忽略。",
    "stats.originWrongAgg":
        "{card}：`origin` 只适用于 `agg: latest`、`min` 或 `max`，不适用于 `{agg}`。绘制时将不使用它。",
    "stats.originNoDate":
        "{card}：该值来自 \"{note}\"，它没有可供 `origin: date` 显示的日期。",
    "stats.groupByInvalid":
        "{card}：`group_by` 应为属性名，却得到 \"{value}\"。将改绘普通卡片。",
    "stats.groupByIgnored": "{card}：使用 `group_by` 时，这些键不起作用并被忽略：{keys}。",
    "stats.groupByMissing":
        "{card}：没有选中的笔记含有 `group_by` 所需的 \"{field}\"。请检查名称：所有笔记都会被归入「无值」。",
    "stats.limitInvalid":
        "{card}：`limit` 应为大于等于 1 的整数，却得到 \"{value}\"。将显示 {limit} 行。",
    "stats.limitWithoutGroupBy": "{card}：`limit` 只适用于 `group_by`。已忽略。",
    "stats.inlineGroupByHidden":
        "`layout: inline` 不绘制 `group_by` 卡片：{cards}。请用 `layout: cards` 查看。",
    "stats.groupNoValue": "无值",
    "stats.groupNoNotes": "没有匹配的笔记。",
    "stats.groupOverlap":
        "一篇笔记若有多个值，会在每一组中都计入，因此各行相加可能超过笔记总数。",
    "stats.groupMore.one": "更多值",
    "stats.groupMore.few": "更多值",
    "stats.groupMore.many": "更多值",
    "stats.groupMore.other": "更多值",

    "progress.empty": "没有可绘制的进度条。应为 `items:` 或一个列表。",
    "progress.goalRequired":
        "{card}：`goal:` 需要数字、`7h 30m` 这样的时长，或 `usual`（用过去周期设定目标）。目前没有可比较的基准。",
    "progress.goalNotPositive": "{card}：目标 {goal} 无法填充，必须大于零。",
    "progress.goalDurationOnCount":
        "{card}：`goal: {value}` 是时长，但 `agg: {agg}` 统计的是天数或笔记数而非时间，将按分钟应用。",
    "progress.usualGoal": "通常 {value}",
    "progress.usualTitle.one": "过去 {count} 个周期的平均值",
    "progress.usualTitle.few": "过去 {count} 个周期的平均值",
    "progress.usualTitle.many": "过去 {count} 个周期的平均值",
    "progress.usualTitle.other": "过去 {count} 个周期的平均值",
    "progress.usualNeedsPeriod":
        "{card}：`goal: usual` 需要 `period` 来指定用哪些过去周期设定目标。请给进度条或块根部加上 `period: month`、`period: week` 或 `period: 30d`。",
    "progress.usualNeedsRepeating":
        "{card}：`goal: usual` 需要一个可重复的周期，如 `month`、`week`、`30d` 或 `2026-10`。`from`/`to` 区间之前没有周期，因此该值将不显示目标。",
    "progress.usualBadCount":
        "{card}：`goal: { usual: {value} }` 应为 1 到 {max} 的整数个周期。将使用最近 {count} 个。",
    "progress.usualNoHistory":
        "{card}：此周期之前还没有历史记录，因此没有「通常」目标可供比较。该值将不显示进度条。",
    "progress.usualZero":
        "{card}：过去周期的平均值是 0，无法填充。该值将不显示进度条。",

    "stats.trendNeedsField": "{card}：`trend` 需要一个 `field:` 来绘图。单纯统计笔记数没有曲线。",
    "stats.trendInvalid": "{card}：`trend` 应为 30d 这样的天数，却得到 \"{value}\"。",

    "dateFormat.invalid": "`date_format` 应为 DD.MM.YYYY 这样的日期格式，却得到 \"{value}\"。已忽略。",
    "dateFormat.notADay":
        "`date_format: {format}` 不含年、月、日，无法确定某一天。已忽略。请写成 DD.MM.YYYY 这样的格式。",
    "dateFormat.unmatched":
        "`date_format: {format}` 与选中的笔记都不匹配，例如 \"{example}\" 就不是这种写法。",

    "period.invalid":
        "{card}：`period` 应为 week、month、year、滚动窗口（如 30d）、note、某个周期（如 2026-W40），或起止日期，却得到 \"{value}\"。将不经过滤地绘制。",
    "period.noDatedNotes":
        "{card}：选中的笔记没有一篇以 YYYY-MM-DD 这样的日期开头。若名字用的是 DD.MM.YYYY 等其他写法，请设置 `date_format:`；若日期在属性里，请添加 `date_field:`。",
    "period.noDatedNotesField": "{card}：选中的笔记中没有一篇在 \"{field}\" 中含有日期。",
    "period.dateFieldUnused":
        "{card}：`date_field` 在这里不起作用。它只影响 `period`、`streak`、`current_streak`、`latest` 和 `trend`。",
    "period.noteNotAPeriod":
        "`{key}: note` 需要一篇按日、周、月、季或年命名的笔记，而这篇笔记是 \"{name}\"。请按以下格式之一命名：{formats}。",
    "period.boundsInvalid":
        "`{key}` 作为映射时应包含 `from` 和 `to`，各为 2026-09-01 这样的日期，却得到 \"{value}\"。",
    "period.boundsNoFrom":
        "`{key}` 有 `to` 但没有 `from`。时间窗口需要起点：请加上 `from:` 和一个日期，如 2026-09-01。",
    "period.boundsOrder":
        "`{key}` 的起点晚于终点：`from: {from}` 晚于 `to: {to}`。请对调。",
    "period.weekYearTrap":
        "`{key}`：`{name}` 被解读为 {start} 到 {end} 的那一周，跨了年，而周记格式从日历年（`YYYY`）取年份。在新年前后，这样的名字可能表示相隔一年的某一周。请把 `{format}` 用作 Periodic Notes 的周记格式。",
    "period.atCard": "{card}：{message}",
    "period.noteFuture": "这个窗口从 {date} 开始，目前还没有可统计的内容。",
    "period.templateNote":
        "这篇笔记是模板，这里暂时没有可统计的内容。由它生成并按周期命名的笔记（如 2026-W40）才会统计该周期。",
    "period.windowSpan": "{from} 至 {to}",

    "compare.notBoolean":
        "{card}：`compare` 应为 true、false 或 usual，却得到 \"{value}\"。已跳过比较。",
    "compare.needsPeriod": "{card}：`compare` 需要设置 `period`。目前没有可比较的对象。",
    "compare.streakUnsupported":
        "{card}：`compare` 不适用于 `streak` 或 `current_streak`——没有独立的前一周期数值可供比较。",
    "compare.betterUnused": "{card}：没有 `compare: true` 时 `better` 不起作用。",
    "compare.badBetter": "{card}：`better` 应为 `up` 或 `down`，却得到 \"{value}\"。差值保持中性。",
    "compare.vsWeek": "与上周同一几天相比：{value}",
    "compare.vsMonth": "与上月同一几天相比：{value}",
    "compare.vsYear": "与去年同一几天相比：{value}",
    "compare.vsQuarter": "与上季度同一几天相比：{value}",
    "compare.vsPreviousDay": "与前一天相比：{value}",
    "compare.vsPreviousWeek": "与前一周相比：{value}",
    "compare.vsPreviousMonth": "与前一月相比：{value}",
    "compare.vsPreviousQuarter": "与前一季度相比：{value}",
    "compare.vsPreviousYear": "与前一年相比：{value}",
    "compare.vsDays.one": "与前一天相比：{value}",
    "compare.vsDays.few": "与前 {count} 天相比：{value}",
    "compare.vsDays.many": "与前 {count} 天相比：{value}",
    "compare.vsDays.other": "与前 {count} 天相比：{value}",
    "compare.usualNeedsAvg":
        "{card}：`compare: usual` 只适用于 `agg: avg`。「通常」水平是平均值，因此不绘制差值。",
    "compare.vsUsual": "与通常相比：{value}",
    "compare.previous": "（原为 {value}）",
    "compare.noHistory": "此周期之前无历史记录",

    "countdown.empty": "没有可绘制的日期。应为 `items:` 或一个列表。",
    "countdown.dateRequired": "{card}：`date:` 和 `field:` 都未设置。没有可倒计时的目标。",
    "countdown.dateInvalid": "{card}：\"{date}\" 不是日期。应为 YYYY-MM-DD。",
    "countdown.dateAndField":
        "{card}：`date:` 和 `field:` 都设置了。请只保留一个：要么在此写日期，要么从笔记属性读取。",
    "countdown.fieldInvalid": "{card}：`field` 应为属性名，却得到 \"{value}\"。",
    "countdown.fieldMissing":
        "{card}：选中的笔记中没有一篇填写了 \"{field}\"。请检查名称、`source`、`tag` 和 `where`。",
    "countdown.fieldNotDate":
        "{card}：\"{note}\" 中的 \"{field}\" 是 \"{value}\"，不是日期。应为 YYYY-MM-DD，或在 `items:` 旁用 `date_format:` 指定其他格式。",
    "countdown.repeatInvalid": "{card}：`repeat` 应为 `yearly`，却得到 \"{value}\"。",
    "countdown.selectionUnused":
        "{card}：`source`、`tag` 和 `where` 只用于选择读取 `field` 的笔记。使用 `date:` 时它们会被忽略。",
    "countdown.pickInvalid": "{card}：`pick` 应为 `latest` 或 `next`，却得到 \"{value}\"。",
    "countdown.pickUnused":
        "{card}：`pick` 只用于在读取 `field` 的笔记中挑选。使用 `date:` 时会被忽略。",
    "countdown.nothingAhead":
        "{card}：\"{field}\" 中没有仍在未来的日期。最近的是 \"{note}\" 中的 {date}。",
    "countdown.pickSkipped.one":
        "{card}：跳过了 {count} 篇笔记，其 \"{field}\" 不是日期：\"{note}\" 中的 \"{value}\"。应为 YYYY-MM-DD，或在 `items:` 旁用 `date_format:` 指定其他格式。",
    "countdown.pickSkipped.few":
        "{card}：跳过了 {count} 篇笔记，其 \"{field}\" 不是日期，例如 \"{note}\" 中的 \"{value}\"。应为 YYYY-MM-DD，或在 `items:` 旁用 `date_format:` 指定其他格式。",
    "countdown.pickSkipped.many":
        "{card}：跳过了 {count} 篇笔记，其 \"{field}\" 不是日期，例如 \"{note}\" 中的 \"{value}\"。应为 YYYY-MM-DD，或在 `items:` 旁用 `date_format:` 指定其他格式。",
    "countdown.pickSkipped.other":
        "{card}：跳过了 {count} 篇笔记，其 \"{field}\" 不是日期，例如 \"{note}\" 中的 \"{value}\"。应为 YYYY-MM-DD，或在 `items:` 旁用 `date_format:` 指定其他格式。",
    "countdown.today": "今天",
    "countdown.daysLeft.one": "天后",
    "countdown.daysLeft.few": "天后",
    "countdown.daysLeft.many": "天后",
    "countdown.daysLeft.other": "天后",
    "countdown.daysAgo.one": "天前",
    "countdown.daysAgo.few": "天前",
    "countdown.daysAgo.many": "天前",
    "countdown.daysAgo.other": "天前",
    "countdown.years.one": "周年",
    "countdown.years.few": "周年",
    "countdown.years.many": "周年",
    "countdown.years.other": "周年",

    "today.expectFields": "应为一组字段，例如 `daily: true`。",
    "today.nothingToShow": "没有可显示的内容：请启用 `daily`、`weekly` 或 `monthly`。",
    "today.notBoolean": "`{key}` 应为 true 或 false，却得到 \"{value}\"。将按 {read} 读取。",
    "today.badClock":
        "`clock` 应为 true、false、minutes 或 seconds，却得到 \"{value}\"。时钟将不显示。",
    "today.daily": "今天",
    "today.weekly": "本周",
    "today.monthly": "本月",
    "today.missingNote": "{path}：这篇笔记还不存在，点击即可创建",
    "today.badDate":
        "`date` 只接受 `note`（本块所在笔记的日期），却得到 \"{value}\"。将显示今天。",
    "today.noteNotADay":
        "`date: note` 需要一篇按某一天命名的笔记，而这篇笔记是 \"{name}\"。请按以下格式之一命名：{formats}。",
    "today.templateNote": "这篇笔记是模板，还没有具体日期。由它生成的日记会显示自己的日期。",
    "today.clockWithNoteDate":
        "`date: note` 时不显示 `clock`：在讲某一天的笔记里，当前时间没有意义。请移除 `clock`。",
    "today.navWithoutNoteDate": "`nav` 只适用于 `date: note`，已忽略。",
    "today.noteDaily": "日",
    "today.noteWeekly": "周",
    "today.noteMonthly": "月",
    "today.thisNote": "本篇笔记",

    "heatmap.expectFields": "应为一组字段，例如 `source:` 和 `field:`。",
    "heatmap.fieldRequired": "未指定 `field`，没有可用于着色的数字。",
    "heatmap.noData":
        "没有笔记同时具备可解析的日期，以及 \"{field}\" 中的数字、`7h 30m` 这样的时长或复选框。请检查 `source`；若名字用的是 DD.MM.YYYY 等其他日期写法，请设置 `date_format`；若日期在属性里，请设置 `date_field`。",
    "heatmap.fieldMissing": "选中的笔记中没有一篇含有 \"{field}\"。请检查字段名和 `source`。",
    "heatmap.fieldNotNumeric":
        "\"{field}\" 存的是文本或其他非数字值，也不是 `7h 30m` 这样的时长或复选框。若要统计它，请在数字卡里用 `agg: count` 配合 `where: \"{field} contains ...\"`。",
    "heatmap.fieldInvalid": "`field` 应为属性名或属性名列表，却得到 \"{value}\"。",
    "heatmap.fieldListEmpty": "`field` 是空列表。请至少添加一个属性名。",
    "heatmap.fieldListInvalid": "`field` 的列表项必须是纯属性名，却得到 \"{value}\"。",
    "heatmap.perDayInvalid": "`per_day` 应为 sum、avg 或 max，却得到 \"{value}\"。将使用 sum。",
    "heatmap.skipFieldInvalid": "`skip_field` 应为属性名，却得到 \"{value}\"。已忽略。",
    "heatmap.fieldUnused":
        "\"{field}\" 在这里从未提供过值。请检查名称，或确认它确实存着数字、`7h 30m` 这样的时长或复选框。",
    "heatmap.layersAndField":
        "`layers` 和 `field` 都设置了。请二选一：多种颜色用 `layers`，单一颜色用 `field`。",
    "heatmap.layersColorIgnored": "`color` 已忽略：`layers` 中的每一项都自带颜色。",
    "heatmap.layersInvalid": "`layers` 应为映射列表，却得到 \"{value}\"。",
    "heatmap.layersEmpty": "`layers` 是空列表。请至少添加一层。",
    "heatmap.layerNotMap": "第 {position} 层应为含 `field` 的映射，却得到 \"{value}\"。",
    "heatmap.layerLabelInvalid": "第 {position} 层：`label` 应为名称，却得到 \"{value}\"。",
    "heatmap.layerAt": "第 {position} 层：{message}",
    "heatmap.pickInvalid": "`pick` 应为 first 或 max，却得到 \"{value}\"。将使用 first。",
    "heatmap.pickWithoutLayers":
        "`pick` 已忽略：它只用于在 `layers` 之间挑选，而这个块只有一个 `field`。",
    "heatmap.rangeInvalid":
        "`range` 应为 week、month、year、滚动窗口（如 30d）、note、某个周期（如 2026-W40），或起止日期，却得到 \"{value}\"。将改为按年绘制网格。",
    "heatmap.layoutInvalid": "`layout` 应为 grid 或 calendar，却得到 \"{value}\"。将使用 grid。",
    "heatmap.calendarNeedsRange":
        "`layout: calendar` 需要月或周：`range: month`、`range: week`，或某个具体的月/周（如 `range: 2026-10`），或在周记里用 `range: note`。将改画网格。",
    "heatmap.calendarBandsIgnored":
        "`layout: calendar` 时 `bands` 被忽略：日期显示的是圆点而非色阶。",
    "heatmap.calendarSpan": "{from} 至 {to}",
    "heatmap.caption": "{year} 年，{field}：平均 {average}，{total} 天中有 {present} 天",
    "heatmap.captionMarks": "{year} 年，{field}：{total} 天中有 {present} 天",
    "heatmap.captionRange": "{field}：平均 {average}，{total} 天中有 {present} 天",
    "heatmap.captionRangeMarks": "{field}：{total} 天中有 {present} 天",
    "heatmap.titleYear": "{title}（{year} 年）",
    "heatmap.cell": "{date}：{field} {value}",
    "heatmap.cellLayers": "{date}：{parts}",
    "heatmap.cellPart": "{label} {value}",
    "heatmap.cellWithNote": "{cell}（{note}）",
    "heatmap.notesCount.one": "{count} 篇笔记",
    "heatmap.notesCount.few": "{count} 篇笔记",
    "heatmap.notesCount.many": "{count} 篇笔记",
    "heatmap.notesCount.other": "{count} 篇笔记",
    "heatmap.cellEmpty": "{date}：无数据",
    "heatmap.cellSkipped": "{cell}，休息日",
    "heatmap.cellEmptySkipped": "{date}：休息日",
    "heatmap.cellToday": "{cell}，今天",
    "heatmap.legendSkipped": "休息日",
    "heatmap.durationMixed":
        "\"{field}\" 混合了时长（\"{durationNote}\"）和普通数字（\"{plainNote}\"）。它们都会按分钟计，并以普通数字显示。",
    "heatmap.checkboxListNumber":
        "\"{note}\" 中的 \"{field}\" 存的是数字，因此这个列表里的复选框不按天统计：只有勾选的日子会显示为最深色。",
    "heatmap.durationThresholdOnPlain":
        "`bands` 的阈值 \"{value}\" 是时长，但 \"{field}\" 存的是普通数字，将按分钟应用。",

    "chart.expectFields": "应为一组字段，例如 `source:` 和 `field:`。",
    "chart.fieldRequired":
        "未指定 `field` 或 `series`，没有可绘制的数字。请添加 `field:`，或用 `agg: count` 统计笔记数。",
    "chart.fieldInvalid": "`field` 应为属性名，却得到 \"{value}\"。",
    "chart.seriesAndField":
        "`series` 和 `field` 都设置了。请二选一：单条线用 `field`，多条线用 `series`。",
    "chart.fieldListAtRoot":
        "这里的 `field` 只接受一个属性。多条线请用 `series:`，或写成 `series: [{field: [a, b]}]` 把它们合并为一条。",
    "chart.seriesInvalid": "`series` 应为映射列表，却得到 \"{value}\"。",
    "chart.seriesEmpty": "`series` 是空列表。请至少添加一条序列。",
    "chart.seriesTooMany":
        "`series` 有 {count} 项，一张图最多容纳 {max} 项。请拆成两个块。",
    "chart.seriesNotMap": "第 {position} 条序列应为含 `field` 的映射，却得到 \"{value}\"。",
    "chart.seriesAt": "第 {position} 条序列：{message}",
    "chart.seriesFieldRequired": "未指定 `field`，没有可绘制的数字。",
    "chart.labelInvalid": "`label` 应为名称，却得到 \"{value}\"。",
    "chart.labelIgnored": "`label` 已忽略：`series` 中每一项都自带标签。",
    "chart.colorIgnored": "`color` 已忽略：`series` 中每一项都自带颜色。",
    "chart.typeInvalid": "`type` 应为 line 或 bar，却得到 \"{value}\"。将绘制折线图。",
    "chart.bucketInvalid": "`bucket` 应为 day、week、month 或 year，却得到 \"{value}\"。将使用 day。",
    "chart.aggInvalid": "未知的聚合方式 \"{value}\"。可选：{available}。",
    "chart.aggInvalidGuess": "未知的聚合方式 \"{value}\"。是否是 \"{guess}\"？可选：{available}。",
    "chart.countIgnoresField":
        "`agg: count` 统计有日期的笔记，不读取 `field`。该字段已忽略。",
    "chart.countLabel": "篇笔记",
    "chart.rangeInvalid":
        "`range` 应为 week、month、year、滚动窗口（如 30d）、note、某个周期（如 2026-W40），或起止日期，却得到 \"{value}\"。将使用该时间粒度的默认值。",
    "chart.tooManyBuckets":
        "这个窗口包含超过 {max} 个时间点，只绘制最近的 {max} 个。试试 `bucket: {next}`。",
    "chart.rangeShorterThanBucket":
        "窗口不超过一个 `bucket`，看不出趋势。请扩大 `range` 或选更小的 `bucket`。",
    "chart.goalInvalid": "`goal` 应为数字或 `7h 30m` 这样的时长，却得到 \"{value}\"。已忽略。",
    "chart.goalDurationOnPlain":
        "`goal: {value}` 是时长，但图表存的是普通数字，将按分钟应用。",
    "chart.unitInvalid": "`unit` 应为文本，却得到 \"{value}\"。已忽略。",
    "chart.badPrecision":
        "`precision` 应为 0 到 {max} 的整数，却得到 \"{value}\"。将按默认方式四舍五入。",
    "chart.durationUnitIgnored":
        "\"{field}\" 存的是自带单位的时长，`unit: {unit}` 已忽略。",
    "chart.durationMixed":
        "\"{field}\" 混合了时长（\"{durationNote}\"）和普通数字（\"{plainNote}\"）。它们都会按分钟计，并以普通数字显示。",
    "chart.fieldMissing": "选中的笔记中没有一篇含有 \"{field}\"。请检查字段名和 `source`。",
    "chart.fieldNotNumeric":
        "\"{field}\" 存的是文本或其他非数字值，也不是 `7h 30m` 这样的时长或复选框，因此没有可绘制的数据。",
    "chart.noData":
        "\"{field}\" 只在没有日期的笔记里有数字。请把日记命名为 YYYY-MM-DD；若用 DD.MM.YYYY 等其他写法，请设置 `date_format:`；若日期在属性里，请添加 `date_field:`。",
    "chart.fieldUnused":
        "\"{field}\" 在这里从未提供过值。请检查名称，或确认它确实存着数字、`7h 30m` 这样的时长或复选框。",
    "chart.noDatedNotes":
        "选中的笔记没有一篇以 YYYY-MM-DD 这样的日期开头。若用 DD.MM.YYYY 等其他写法，请设置 `date_format:`；若日期在属性里，请添加 `date_field:`。",
    "chart.noDatedNotesField": "选中的笔记中没有一篇在 \"{field}\" 中含有日期。",
    "chart.caption": "{label}：{agg}{per}，{span}",
    "chart.captionMixed": "{label}：{per}，{span}",
    "chart.aggSum": "总和",
    "chart.aggAvg": "平均",
    "chart.aggMin": "最小",
    "chart.aggMax": "最大",
    "chart.aggCount": "计数",
    "chart.perDay": "每日",
    "chart.perWeek": "每周",
    "chart.perMonth": "每月",
    "chart.perYear": "每年",
    "chart.days.one": "最近 {count} 天",
    "chart.days.few": "最近 {count} 天",
    "chart.days.many": "最近 {count} 天",
    "chart.days.other": "最近 {count} 天",
    "chart.weeks.one": "最近 {count} 周",
    "chart.weeks.few": "最近 {count} 周",
    "chart.weeks.many": "最近 {count} 周",
    "chart.weeks.other": "最近 {count} 周",
    "chart.months.one": "最近 {count} 个月",
    "chart.months.few": "最近 {count} 个月",
    "chart.months.many": "最近 {count} 个月",
    "chart.months.other": "最近 {count} 个月",
    "chart.years.one": "最近 {count} 年",
    "chart.years.few": "最近 {count} 年",
    "chart.years.many": "最近 {count} 年",
    "chart.years.other": "最近 {count} 年",
    "chart.notesCount.one": "{count} 篇笔记",
    "chart.notesCount.few": "{count} 篇笔记",
    "chart.notesCount.many": "{count} 篇笔记",
    "chart.notesCount.other": "{count} 篇笔记",
    "chart.point": "{date}：{series} {value}",
    "chart.pointParts": "{date}：{parts}",
    "chart.pointPart": "{label} {value}",
    "chart.pointNoData": "{date}：无数据",
    "chart.pointWithNote": "{point}（{note}）",
    "chart.soFar": "{point}，截至目前",
    "chart.weekOf": "{date} 所在周",
    "chart.goalLabel": "目标 {value}",
    "chart.emptyRange": "{span} 内无数据",
    "chart.emptyWindow": "{window} 无数据",
    "chart.kindLine": "折线图",
    "chart.kindBar": "柱状图",
    "chart.summary": "{kind}：{series}，{span}",
    "chart.valueWithUnit": "{value} {unit}",

    "insert.name": "插入块",
    "insert.placeholder": "插入哪种块？",
    "insert.indexing": "Obsidian 仍在为笔记库建立索引，示例可能使用默认文件夹和字段。",
    "command.installSkill": "安装 Agent Skill",
    "command.installAgents": "在 AGENTS.md 中添加 Agent 段落",
    "command.checkBlocks": "检查本篇笔记中的块",
    "command.vaultProfile": "写入笔记库档案",
    "command.checkNoNote": "请打开一篇笔记以检查其中的块。",
    "command.checkDone": "已检查 {blocks}：{errors}、{warnings}。报告位于 {path}",
    "command.checkNone": "本篇笔记中没有 Dashy 块。报告位于 {path}",
    "command.profileDone": "笔记库档案已写入 {path}",
    "command.writeFailed": "无法写入 {path}：{message}",
    "command.checkFailed": "无法检查 {note} 中的块：{message}",
    "command.profileFailed": "无法读取笔记库以生成档案：{message}",
    "command.blocks.one": "{count} 个块",
    "command.blocks.few": "{count} 个块",
    "command.blocks.many": "{count} 个块",
    "command.blocks.other": "{count} 个块",
    "command.errors.one": "{count} 个错误",
    "command.errors.few": "{count} 个错误",
    "command.errors.many": "{count} 个错误",
    "command.errors.other": "{count} 个错误",
    "command.warnings.one": "{count} 条警告",
    "command.warnings.few": "{count} 条警告",
    "command.warnings.many": "{count} 条警告",
    "command.warnings.other": "{count} 条警告",
    "block.tiles": "带文件夹计数的导航磁贴",
    "block.stats": "对所选笔记统计的数字卡",
    "block.progress": "目标进度条",
    "block.today": "今天的日期与周期笔记",
    "block.countdown": "距离某日期还有几天",
    "block.heatmap": "一整年的日历，按数字着色",
    "block.chart": "按日、周或月展示数字的折线或柱状图",

    "about.heading": "关于",
    "about.bug": "报告缺陷",
    "about.bugDesc": "打开 GitHub，并自动填好版本信息。",
    "about.feature": "建议新功能",
    "about.featureDesc": "告诉我你想做却做不到的东西。",
    "about.docs": "使用文档",
    "about.docsDesc": "每种块、每个键，都附示例。",
    "about.funding": "请我喝杯咖啡",
    "about.fundingDesc": "这个插件免费且保持免费。完全凭你自愿。",
    "about.open": "打开",

    "settings.languageHeading": "语言",
    "settings.language": "插件语言",
    "settings.languageDesc": "块中显示的文字。默认跟随 Obsidian，也可另行选择。",
    "settings.languageAuto": "跟随 Obsidian",

    "settings.periodicHeading": "周期笔记",
    "settings.dailyFolder": "日记文件夹",
    "settings.dailyFolderDesc": "留空则在安装了 Periodic Notes 插件时使用它的设置。",
    "settings.weeklyFolder": "周记文件夹",
    "settings.monthlyFolder": "月记文件夹",
    "settings.followPeriodic": "供「今天」块使用。留空则跟随 Periodic Notes。",

    "settings.startDayHeading": "新的一天",
    "settings.startDayHour": "新一天开始于",
    "settings.startDayHourDesc":
        "各块把什么时间算作「今天」：「今天」块链接哪篇笔记，以及 period、compare 和 trend 窗口在哪里结束。设为午夜可保持原有行为；它不会改变笔记本身属于哪一天。",

    "settings.weekStartHeading": "周",
    "settings.weekStart": "一周开始于",
    "settings.weekStartDesc":
        "周窗口从哪里开始：热力图网格及其星期标签、period: week 与 range: week、compare，以及图表按周统计。周记命名仍遵循 Obsidian 和 Periodic Notes。",
    "settings.weekStartAuto": "自动（按语言）",

    "settings.skillHeading": "AI Agent Skill",
    "settings.skillName": "本笔记库中的 Skill 文件",
    "settings.skillNotInstalled":
        "写入 {path}，让 Agent（Claude Code、Cursor）替你编写这些块。",
    "settings.skillCurrent": "已安装，架构版本 {version}。无需操作。",
    "settings.skillOutdated": "已安装架构版本 {installed}，当前可用 {available}。",
    "settings.agentsName": "笔记库根目录的 AGENTS.md",
    "settings.agentsNotInstalled":
        "为不读取 Claude Skill 的 Agent（Cursor、Codex 等）写入 {path}。只有围栏段落归我们管理，文件里的其他内容保持原样。",
    "settings.agentsCurrent": "已写入，架构版本 {version}。无需操作。",
    "settings.agentsOutdated": "已按架构版本 {installed} 写入，当前可用 {available}。",
    "settings.agentsUntouched":
        "{path} 中有写了一半的 Dashy 段落，已保持原样。请删掉残留的标记后重试。",

    "settings.install": "安装",
    "settings.update": "更新",
    "settings.copyMarkdown": "复制 Markdown",
    "settings.copied": "Skill Markdown 已复制。",
    "settings.written": "Skill 已写入 {path}",
    "settings.writeFailed": "无法写入 Skill：{message}",
    "settings.copyFailed": "无法复制：{message}。请改用「安装」。",
};
