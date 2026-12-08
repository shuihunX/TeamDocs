# 查询桥梁简支梁进度数据

**接口地址**：`/znjz/ibp-service/api/bridges/getOrdinaryDeduce`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：查询桥梁简支梁进度数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| buildId | 构筑物ID | body | true | string | string |
| sectionId | 标段ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultOrdinaryDeduceVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 桥梁简支梁进度数据 | OrdinaryDeduceVO | OrdinaryDeduceVO |
| └─ sideLineList | 侧线数据列表 | array | MainLineVO |
| │ └─ gjLxlDatas | 连续梁数据列表 | array | ContinuousBeamVO |
| │ │ └─ structureName | 结构名称 | string | string |
| │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ └─ deduceplanday | 推演计划天数 | string | string |
| │ │ └─ length | 长度 | string | string |
| │ │ └─ gjSideSpans | 边跨合拢段列表 | array | SpanVO |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ ts2Id | T构2 ID | string | string |
| │ │ │ └─ alias | 别名 | string | string |
| │ │ │ └─ ts1Id | T构1 ID | string | string |
| │ │ │ └─ id | 构件ID | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ └─ gjTStructures | T构列表 | array | TStructureVO |
| │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ └─ rightGjSegments | 右侧挂篮节段列表 | array | SegmentVO |
| │ │ │ │ └─ smallheight | 小端高度 | string | string |
| │ │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ │ └─ centerheight | 中心高度 | string | string |
| │ │ │ │ └─ type | 节段类型 | string | string |
| │ │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ │ └─ largeheight | 大端高度 | string | string |
| │ │ │ │ └─ ebsDataId | EBS数据ID | string | string |
| │ │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ │ └─ name | 名称 | string | string |
| │ │ │ │ └─ width | 宽度 | string | string |
| │ │ │ │ └─ alias | 别名 | string | string |
| │ │ │ │ └─ bottomwidth | 底部宽度 | string | string |
| │ │ │ │ └─ id | 节段ID | string | string |
| │ │ │ │ └─ centermileage | 中心里程 | string | string |
| │ │ │ └─ leftGjSegments | 左侧挂篮节段列表 | array | SegmentVO |
| │ │ │ │ └─ smallheight | 小端高度 | string | string |
| │ │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ │ └─ centerheight | 中心高度 | string | string |
| │ │ │ │ └─ type | 节段类型 | string | string |
| │ │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ │ └─ largeheight | 大端高度 | string | string |
| │ │ │ │ └─ ebsDataId | EBS数据ID | string | string |
| │ │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ │ └─ name | 名称 | string | string |
| │ │ │ │ └─ width | 宽度 | string | string |
| │ │ │ │ └─ alias | 别名 | string | string |
| │ │ │ │ └─ bottomwidth | 底部宽度 | string | string |
| │ │ │ │ └─ id | 节段ID | string | string |
| │ │ │ │ └─ centermileage | 中心里程 | string | string |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ gjPier | T构所属墩台 | TStructurePierVO | TStructurePierVO |
| │ │ │ │ └─ centermileagestr | 中心里程文本 | string | string |
| │ │ │ │ └─ piername | 墩台名称 | string | string |
| │ │ │ │ └─ pilearray | 桩基布置 | string | string |
| │ │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ │ └─ centerLxMileage | 连续梁中心里程 | string | string |
| │ │ │ │ └─ centerLxMileageStr | 连续梁中心里程文本 | string | string |
| │ │ │ │ └─ ismsd | 是否门式墩 | string | string |
| │ │ │ │ └─ id | 墩台ID | string | string |
| │ │ │ │ └─ type | 墩台类型 | string | string |
| │ │ │ │ └─ centermileage | 中心里程 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ id | T构ID | integer(int64) | integer(int64) |
| │ │ └─ gjLinearPortions | 线性段列表 | array | SpanVO |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ ts2Id | T构2 ID | string | string |
| │ │ │ └─ alias | 别名 | string | string |
| │ │ │ └─ ts1Id | T构1 ID | string | string |
| │ │ │ └─ id | 构件ID | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ └─ gjCenterSpans | 中跨合拢段列表 | array | SpanVO |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ ts2Id | T构2 ID | string | string |
| │ │ │ └─ alias | 别名 | string | string |
| │ │ │ └─ ts1Id | T构1 ID | string | string |
| │ │ │ └─ id | 构件ID | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ └─ id | 连续梁ID | integer(int64) | integer(int64) |
| │ │ └─ type | 类型 | string | string |
| │ │ └─ constructiontype | 施工类型 | string | string |
| │ │ └─ deducedate | 推演完成日期 | string | string |
| │ └─ gjYxMaps | 预应力相关数据列表 | array | object |
| │ └─ gjPiers | 墩台数据列表 | array | PierVO |
| │ │ └─ stakeListMap | 桩基分组数据，键为分组序号 | object | object |
| │ │ └─ sideType | 侧线类型 | string | string |
| │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ └─ sideFlag | 侧线标识 | string | string |
| │ │ └─ type | 墩台类型 | string | string |
| │ │ └─ ebsDataId | EBS数据ID | string | string |
| │ │ └─ top | 顶部高程 | string | string |
| │ │ └─ centerLxMileageStr | 连续梁中心里程文本 | string | string |
| │ │ └─ id | 墩台ID | string | string |
| │ │ └─ ssid1 | 特殊结构ID | string | string |
| │ │ └─ gjCaps | 承台列表 | array | CapVO |
| │ │ │ └─ id | 承台ID | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ ebsDataId | EBS数据ID | string | string |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ type | 承台类型 | string | string |
| │ │ │ └─ parentId | 父级ID | string | string |
| │ │ │ └─ pierid | 墩台ID | string | string |
| │ │ └─ height | 高度 | string | string |
| │ │ └─ verticalCables | 竖向预应力筋列表 | array | object |
| │ │ └─ centermileagestr | 中心里程文本 | string | string |
| │ │ └─ ismsd | 是否门式墩 | string | string |
| │ │ └─ gjZkzs | 钻孔桩汇总列表 | array | BoredPileVO |
| │ │ │ └─ useflag | 是否使用 | string | string |
| │ │ │ └─ type | 类型 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ planenddate | 计划结束日期 | string | string |
| │ │ │ └─ pierId | 墩台ID | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ id | 钻孔桩汇总ID | string | string |
| │ │ └─ sequence | 顺序 | string | string |
| │ │ └─ piername | 墩台名称 | string | string |
| │ │ └─ pilearray | 桩基布置 | string | string |
| │ │ └─ gjPierBodys | 墩台身列表 | array | PierBodyVO |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ id | 墩台身ID | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ parentId | 父级ID | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ │ └─ pierid | 墩台ID | string | string |
| │ │ └─ gjArchs | 拱结构列表 | array | object |
| │ │ └─ centermileage | 中心里程 | string | string |
| │ │ └─ tsid | T构ID | string | string |
| │ └─ gjOrdinarys | 简支梁数据列表 | array | OrdinaryBeamVO |
| │ │ └─ jsdate | 架设日期 | string | string |
| │ │ └─ name | 名称 | string | string |
| │ │ └─ startnum | 起始编号 | string | string |
| │ │ └─ id | 简支梁ID | string | string |
| │ │ └─ isfinish | 完成状态 | string | string |
| │ │ └─ endnum | 结束编号 | string | string |
| │ └─ gjDclDatas | 其他桥梁构件数据列表 | array | object |
| └─ planStartTime | 计划开始时间 | string | string |
| └─ hasBreakChain | 是否存在断链 | boolean | boolean |
| └─ mainLine | 主线数据 | MainLineVO | MainLineVO |
| │ └─ gjLxlDatas | 连续梁数据列表 | array | ContinuousBeamVO |
| │ │ └─ structureName | 结构名称 | string | string |
| │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ └─ deduceplanday | 推演计划天数 | string | string |
| │ │ └─ length | 长度 | string | string |
| │ │ └─ gjSideSpans | 边跨合拢段列表 | array | SpanVO |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ ts2Id | T构2 ID | string | string |
| │ │ │ └─ alias | 别名 | string | string |
| │ │ │ └─ ts1Id | T构1 ID | string | string |
| │ │ │ └─ id | 构件ID | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ └─ gjTStructures | T构列表 | array | TStructureVO |
| │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ └─ rightGjSegments | 右侧挂篮节段列表 | array | SegmentVO |
| │ │ │ │ └─ smallheight | 小端高度 | string | string |
| │ │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ │ └─ centerheight | 中心高度 | string | string |
| │ │ │ │ └─ type | 节段类型 | string | string |
| │ │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ │ └─ largeheight | 大端高度 | string | string |
| │ │ │ │ └─ ebsDataId | EBS数据ID | string | string |
| │ │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ │ └─ name | 名称 | string | string |
| │ │ │ │ └─ width | 宽度 | string | string |
| │ │ │ │ └─ alias | 别名 | string | string |
| │ │ │ │ └─ bottomwidth | 底部宽度 | string | string |
| │ │ │ │ └─ id | 节段ID | string | string |
| │ │ │ │ └─ centermileage | 中心里程 | string | string |
| │ │ │ └─ leftGjSegments | 左侧挂篮节段列表 | array | SegmentVO |
| │ │ │ │ └─ smallheight | 小端高度 | string | string |
| │ │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ │ └─ centerheight | 中心高度 | string | string |
| │ │ │ │ └─ type | 节段类型 | string | string |
| │ │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ │ └─ largeheight | 大端高度 | string | string |
| │ │ │ │ └─ ebsDataId | EBS数据ID | string | string |
| │ │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ │ └─ name | 名称 | string | string |
| │ │ │ │ └─ width | 宽度 | string | string |
| │ │ │ │ └─ alias | 别名 | string | string |
| │ │ │ │ └─ bottomwidth | 底部宽度 | string | string |
| │ │ │ │ └─ id | 节段ID | string | string |
| │ │ │ │ └─ centermileage | 中心里程 | string | string |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ gjPier | T构所属墩台 | TStructurePierVO | TStructurePierVO |
| │ │ │ │ └─ centermileagestr | 中心里程文本 | string | string |
| │ │ │ │ └─ piername | 墩台名称 | string | string |
| │ │ │ │ └─ pilearray | 桩基布置 | string | string |
| │ │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ │ └─ centerLxMileage | 连续梁中心里程 | string | string |
| │ │ │ │ └─ centerLxMileageStr | 连续梁中心里程文本 | string | string |
| │ │ │ │ └─ ismsd | 是否门式墩 | string | string |
| │ │ │ │ └─ id | 墩台ID | string | string |
| │ │ │ │ └─ type | 墩台类型 | string | string |
| │ │ │ │ └─ centermileage | 中心里程 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ id | T构ID | integer(int64) | integer(int64) |
| │ │ └─ gjLinearPortions | 线性段列表 | array | SpanVO |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ ts2Id | T构2 ID | string | string |
| │ │ │ └─ alias | 别名 | string | string |
| │ │ │ └─ ts1Id | T构1 ID | string | string |
| │ │ │ └─ id | 构件ID | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ └─ gjCenterSpans | 中跨合拢段列表 | array | SpanVO |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ sequence | 顺序 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ ts2Id | T构2 ID | string | string |
| │ │ │ └─ alias | 别名 | string | string |
| │ │ │ └─ ts1Id | T构1 ID | string | string |
| │ │ │ └─ id | 构件ID | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ └─ id | 连续梁ID | integer(int64) | integer(int64) |
| │ │ └─ type | 类型 | string | string |
| │ │ └─ constructiontype | 施工类型 | string | string |
| │ │ └─ deducedate | 推演完成日期 | string | string |
| │ └─ gjYxMaps | 预应力相关数据列表 | array | object |
| │ └─ gjPiers | 墩台数据列表 | array | PierVO |
| │ │ └─ stakeListMap | 桩基分组数据，键为分组序号 | object | object |
| │ │ └─ sideType | 侧线类型 | string | string |
| │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ └─ sideFlag | 侧线标识 | string | string |
| │ │ └─ type | 墩台类型 | string | string |
| │ │ └─ ebsDataId | EBS数据ID | string | string |
| │ │ └─ top | 顶部高程 | string | string |
| │ │ └─ centerLxMileageStr | 连续梁中心里程文本 | string | string |
| │ │ └─ id | 墩台ID | string | string |
| │ │ └─ ssid1 | 特殊结构ID | string | string |
| │ │ └─ gjCaps | 承台列表 | array | CapVO |
| │ │ │ └─ id | 承台ID | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ ebsDataId | EBS数据ID | string | string |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ type | 承台类型 | string | string |
| │ │ │ └─ parentId | 父级ID | string | string |
| │ │ │ └─ pierid | 墩台ID | string | string |
| │ │ └─ height | 高度 | string | string |
| │ │ └─ verticalCables | 竖向预应力筋列表 | array | object |
| │ │ └─ centermileagestr | 中心里程文本 | string | string |
| │ │ └─ ismsd | 是否门式墩 | string | string |
| │ │ └─ gjZkzs | 钻孔桩汇总列表 | array | BoredPileVO |
| │ │ │ └─ useflag | 是否使用 | string | string |
| │ │ │ └─ type | 类型 | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ planenddate | 计划结束日期 | string | string |
| │ │ │ └─ pierId | 墩台ID | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ id | 钻孔桩汇总ID | string | string |
| │ │ └─ sequence | 顺序 | string | string |
| │ │ └─ piername | 墩台名称 | string | string |
| │ │ └─ pilearray | 桩基布置 | string | string |
| │ │ └─ gjPierBodys | 墩台身列表 | array | PierBodyVO |
| │ │ │ └─ planstartdate | 计划开始日期 | string | string |
| │ │ │ └─ gcfjebsid | 工程分解结构ID | string | string |
| │ │ │ └─ planfinishdate | 计划完成日期 | string | string |
| │ │ │ └─ width | 宽度 | string | string |
| │ │ │ └─ name | 名称 | string | string |
| │ │ │ └─ id | 墩台身ID | string | string |
| │ │ │ └─ isfinish | 完成状态 | string | string |
| │ │ │ └─ startdate | 实际开始日期 | string | string |
| │ │ │ └─ finisheddate | 实际完成日期 | string | string |
| │ │ │ └─ parentId | 父级ID | string | string |
| │ │ │ └─ height | 高度 | string | string |
| │ │ │ └─ pierid | 墩台ID | string | string |
| │ │ └─ gjArchs | 拱结构列表 | array | object |
| │ │ └─ centermileage | 中心里程 | string | string |
| │ │ └─ tsid | T构ID | string | string |
| │ └─ gjOrdinarys | 简支梁数据列表 | array | OrdinaryBeamVO |
| │ │ └─ jsdate | 架设日期 | string | string |
| │ │ └─ name | 名称 | string | string |
| │ │ └─ startnum | 起始编号 | string | string |
| │ │ └─ id | 简支梁ID | string | string |
| │ │ └─ isfinish | 完成状态 | string | string |
| │ │ └─ endnum | 结束编号 | string | string |
| │ └─ gjDclDatas | 其他桥梁构件数据列表 | array | object |
| └─ planEndTime | 计划结束时间 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 桥梁简支梁进度数据
    "sideLineList": [ // 侧线数据列表
      {
        "gjLxlDatas": [ // 连续梁数据列表
          {
            "structureName": "", // 结构名称
            "gcfjebsid": "", // 工程分解结构ID
            "deduceplanday": "", // 推演计划天数
            "length": "", // 长度
            "gjSideSpans": [ // 边跨合拢段列表
              {
                "gcfjebsid": "", // 工程分解结构ID
                "planfinishdate": "", // 计划完成日期
                "isfinish": "", // 完成状态
                "startdate": "", // 实际开始日期
                "finisheddate": "", // 实际完成日期
                "planstartdate": "", // 计划开始日期
                "sequence": "", // 顺序
                "name": "", // 名称
                "width": "", // 宽度
                "ts2Id": "", // T构2 ID
                "alias": "", // 别名
                "ts1Id": "", // T构1 ID
                "id": "", // 构件ID
                "height": "" // 高度
              }
            ],
            "gjTStructures": [ // T构列表
              {
                "sequence": "", // 顺序
                "rightGjSegments": [ // 右侧挂篮节段列表
                  {
                    "smallheight": "", // 小端高度
                    "gcfjebsid": "", // 工程分解结构ID
                    "planfinishdate": "", // 计划完成日期
                    "centerheight": "", // 中心高度
                    "type": "", // 节段类型
                    "isfinish": "", // 完成状态
                    "startdate": "", // 实际开始日期
                    "largeheight": "", // 大端高度
                    "ebsDataId": "", // EBS数据ID
                    "finisheddate": "", // 实际完成日期
                    "planstartdate": "", // 计划开始日期
                    "sequence": "", // 顺序
                    "name": "", // 名称
                    "width": "", // 宽度
                    "alias": "", // 别名
                    "bottomwidth": "", // 底部宽度
                    "id": "", // 节段ID
                    "centermileage": "" // 中心里程
                  }
                ],
                "leftGjSegments": [ // 左侧挂篮节段列表
                  {
                    "smallheight": "", // 小端高度
                    "gcfjebsid": "", // 工程分解结构ID
                    "planfinishdate": "", // 计划完成日期
                    "centerheight": "", // 中心高度
                    "type": "", // 节段类型
                    "isfinish": "", // 完成状态
                    "startdate": "", // 实际开始日期
                    "largeheight": "", // 大端高度
                    "ebsDataId": "", // EBS数据ID
                    "finisheddate": "", // 实际完成日期
                    "planstartdate": "", // 计划开始日期
                    "sequence": "", // 顺序
                    "name": "", // 名称
                    "width": "", // 宽度
                    "alias": "", // 别名
                    "bottomwidth": "", // 底部宽度
                    "id": "", // 节段ID
                    "centermileage": "" // 中心里程
                  }
                ],
                "gcfjebsid": "", // 工程分解结构ID
                "gjPier": { // T构所属墩台
                  "centermileagestr": "", // 中心里程文本
                  "piername": "", // 墩台名称
                  "pilearray": "", // 桩基布置
                  "gcfjebsid": "", // 工程分解结构ID
                  "centerLxMileage": "", // 连续梁中心里程
                  "centerLxMileageStr": "", // 连续梁中心里程文本
                  "ismsd": "", // 是否门式墩
                  "id": "", // 墩台ID
                  "type": "", // 墩台类型
                  "centermileage": "" // 中心里程
                },
                "name": "", // 名称
                "id": 0 // T构ID
              }
            ],
            "gjLinearPortions": [ // 线性段列表
              {
                "gcfjebsid": "", // 工程分解结构ID
                "planfinishdate": "", // 计划完成日期
                "isfinish": "", // 完成状态
                "startdate": "", // 实际开始日期
                "finisheddate": "", // 实际完成日期
                "planstartdate": "", // 计划开始日期
                "sequence": "", // 顺序
                "name": "", // 名称
                "width": "", // 宽度
                "ts2Id": "", // T构2 ID
                "alias": "", // 别名
                "ts1Id": "", // T构1 ID
                "id": "", // 构件ID
                "height": "" // 高度
              }
            ],
            "gjCenterSpans": [ // 中跨合拢段列表
              {
                "gcfjebsid": "", // 工程分解结构ID
                "planfinishdate": "", // 计划完成日期
                "isfinish": "", // 完成状态
                "startdate": "", // 实际开始日期
                "finisheddate": "", // 实际完成日期
                "planstartdate": "", // 计划开始日期
                "sequence": "", // 顺序
                "name": "", // 名称
                "width": "", // 宽度
                "ts2Id": "", // T构2 ID
                "alias": "", // 别名
                "ts1Id": "", // T构1 ID
                "id": "", // 构件ID
                "height": "" // 高度
              }
            ],
            "id": 0, // 连续梁ID
            "type": "", // 类型
            "constructiontype": "", // 施工类型
            "deducedate": "" // 推演完成日期
          }
        ],
        "gjYxMaps": [ // 预应力相关数据列表
          ""
        ],
        "gjPiers": [ // 墩台数据列表
          {
            "stakeListMap": "", // 桩基分组数据，键为分组序号
            "sideType": "", // 侧线类型
            "gcfjebsid": "", // 工程分解结构ID
            "sideFlag": "", // 侧线标识
            "type": "", // 墩台类型
            "ebsDataId": "", // EBS数据ID
            "top": "", // 顶部高程
            "centerLxMileageStr": "", // 连续梁中心里程文本
            "id": "", // 墩台ID
            "ssid1": "", // 特殊结构ID
            "gjCaps": [ // 承台列表
              {
                "id": "", // 承台ID
                "width": "", // 宽度
                "height": "", // 高度
                "name": "", // 名称
                "isfinish": "", // 完成状态
                "startdate": "", // 实际开始日期
                "finisheddate": "", // 实际完成日期
                "planstartdate": "", // 计划开始日期
                "planfinishdate": "", // 计划完成日期
                "ebsDataId": "", // EBS数据ID
                "gcfjebsid": "", // 工程分解结构ID
                "type": "", // 承台类型
                "parentId": "", // 父级ID
                "pierid": "" // 墩台ID
              }
            ],
            "height": "", // 高度
            "verticalCables": [ // 竖向预应力筋列表
              ""
            ],
            "centermileagestr": "", // 中心里程文本
            "ismsd": "", // 是否门式墩
            "gjZkzs": [ // 钻孔桩汇总列表
              {
                "useflag": "", // 是否使用
                "type": "", // 类型
                "isfinish": "", // 完成状态
                "startdate": "", // 实际开始日期
                "finisheddate": "", // 实际完成日期
                "planstartdate": "", // 计划开始日期
                "planenddate": "", // 计划结束日期
                "pierId": "", // 墩台ID
                "name": "", // 名称
                "id": "" // 钻孔桩汇总ID
              }
            ],
            "sequence": "", // 顺序
            "piername": "", // 墩台名称
            "pilearray": "", // 桩基布置
            "gjPierBodys": [ // 墩台身列表
              {
                "planstartdate": "", // 计划开始日期
                "gcfjebsid": "", // 工程分解结构ID
                "planfinishdate": "", // 计划完成日期
                "width": "", // 宽度
                "name": "", // 名称
                "id": "", // 墩台身ID
                "isfinish": "", // 完成状态
                "startdate": "", // 实际开始日期
                "finisheddate": "", // 实际完成日期
                "parentId": "", // 父级ID
                "height": "", // 高度
                "pierid": "" // 墩台ID
              }
            ],
            "gjArchs": [ // 拱结构列表
              ""
            ],
            "centermileage": "", // 中心里程
            "tsid": "" // T构ID
          }
        ],
        "gjOrdinarys": [ // 简支梁数据列表
          {
            "jsdate": "", // 架设日期
            "name": "", // 名称
            "startnum": "", // 起始编号
            "id": "", // 简支梁ID
            "isfinish": "", // 完成状态
            "endnum": "" // 结束编号
          }
        ],
        "gjDclDatas": [ // 其他桥梁构件数据列表
          ""
        ]
      }
    ],
    "planStartTime": "", // 计划开始时间
    "hasBreakChain": false, // 是否存在断链
    "mainLine": { // 主线数据
      "gjLxlDatas": [ // 连续梁数据列表
        {
          "structureName": "", // 结构名称
          "gcfjebsid": "", // 工程分解结构ID
          "deduceplanday": "", // 推演计划天数
          "length": "", // 长度
          "gjSideSpans": [ // 边跨合拢段列表
            {
              "gcfjebsid": "", // 工程分解结构ID
              "planfinishdate": "", // 计划完成日期
              "isfinish": "", // 完成状态
              "startdate": "", // 实际开始日期
              "finisheddate": "", // 实际完成日期
              "planstartdate": "", // 计划开始日期
              "sequence": "", // 顺序
              "name": "", // 名称
              "width": "", // 宽度
              "ts2Id": "", // T构2 ID
              "alias": "", // 别名
              "ts1Id": "", // T构1 ID
              "id": "", // 构件ID
              "height": "" // 高度
            }
          ],
          "gjTStructures": [ // T构列表
            {
              "sequence": "", // 顺序
              "rightGjSegments": [ // 右侧挂篮节段列表
                {
                  "smallheight": "", // 小端高度
                  "gcfjebsid": "", // 工程分解结构ID
                  "planfinishdate": "", // 计划完成日期
                  "centerheight": "", // 中心高度
                  "type": "", // 节段类型
                  "isfinish": "", // 完成状态
                  "startdate": "", // 实际开始日期
                  "largeheight": "", // 大端高度
                  "ebsDataId": "", // EBS数据ID
                  "finisheddate": "", // 实际完成日期
                  "planstartdate": "", // 计划开始日期
                  "sequence": "", // 顺序
                  "name": "", // 名称
                  "width": "", // 宽度
                  "alias": "", // 别名
                  "bottomwidth": "", // 底部宽度
                  "id": "", // 节段ID
                  "centermileage": "" // 中心里程
                }
              ],
              "leftGjSegments": [ // 左侧挂篮节段列表
                {
                  "smallheight": "", // 小端高度
                  "gcfjebsid": "", // 工程分解结构ID
                  "planfinishdate": "", // 计划完成日期
                  "centerheight": "", // 中心高度
                  "type": "", // 节段类型
                  "isfinish": "", // 完成状态
                  "startdate": "", // 实际开始日期
                  "largeheight": "", // 大端高度
                  "ebsDataId": "", // EBS数据ID
                  "finisheddate": "", // 实际完成日期
                  "planstartdate": "", // 计划开始日期
                  "sequence": "", // 顺序
                  "name": "", // 名称
                  "width": "", // 宽度
                  "alias": "", // 别名
                  "bottomwidth": "", // 底部宽度
                  "id": "", // 节段ID
                  "centermileage": "" // 中心里程
                }
              ],
              "gcfjebsid": "", // 工程分解结构ID
              "gjPier": { // T构所属墩台
                "centermileagestr": "", // 中心里程文本
                "piername": "", // 墩台名称
                "pilearray": "", // 桩基布置
                "gcfjebsid": "", // 工程分解结构ID
                "centerLxMileage": "", // 连续梁中心里程
                "centerLxMileageStr": "", // 连续梁中心里程文本
                "ismsd": "", // 是否门式墩
                "id": "", // 墩台ID
                "type": "", // 墩台类型
                "centermileage": "" // 中心里程
              },
              "name": "", // 名称
              "id": 0 // T构ID
            }
          ],
          "gjLinearPortions": [ // 线性段列表
            {
              "gcfjebsid": "", // 工程分解结构ID
              "planfinishdate": "", // 计划完成日期
              "isfinish": "", // 完成状态
              "startdate": "", // 实际开始日期
              "finisheddate": "", // 实际完成日期
              "planstartdate": "", // 计划开始日期
              "sequence": "", // 顺序
              "name": "", // 名称
              "width": "", // 宽度
              "ts2Id": "", // T构2 ID
              "alias": "", // 别名
              "ts1Id": "", // T构1 ID
              "id": "", // 构件ID
              "height": "" // 高度
            }
          ],
          "gjCenterSpans": [ // 中跨合拢段列表
            {
              "gcfjebsid": "", // 工程分解结构ID
              "planfinishdate": "", // 计划完成日期
              "isfinish": "", // 完成状态
              "startdate": "", // 实际开始日期
              "finisheddate": "", // 实际完成日期
              "planstartdate": "", // 计划开始日期
              "sequence": "", // 顺序
              "name": "", // 名称
              "width": "", // 宽度
              "ts2Id": "", // T构2 ID
              "alias": "", // 别名
              "ts1Id": "", // T构1 ID
              "id": "", // 构件ID
              "height": "" // 高度
            }
          ],
          "id": 0, // 连续梁ID
          "type": "", // 类型
          "constructiontype": "", // 施工类型
          "deducedate": "" // 推演完成日期
        }
      ],
      "gjYxMaps": [ // 预应力相关数据列表
        ""
      ],
      "gjPiers": [ // 墩台数据列表
        {
          "stakeListMap": "", // 桩基分组数据，键为分组序号
          "sideType": "", // 侧线类型
          "gcfjebsid": "", // 工程分解结构ID
          "sideFlag": "", // 侧线标识
          "type": "", // 墩台类型
          "ebsDataId": "", // EBS数据ID
          "top": "", // 顶部高程
          "centerLxMileageStr": "", // 连续梁中心里程文本
          "id": "", // 墩台ID
          "ssid1": "", // 特殊结构ID
          "gjCaps": [ // 承台列表
            {
              "id": "", // 承台ID
              "width": "", // 宽度
              "height": "", // 高度
              "name": "", // 名称
              "isfinish": "", // 完成状态
              "startdate": "", // 实际开始日期
              "finisheddate": "", // 实际完成日期
              "planstartdate": "", // 计划开始日期
              "planfinishdate": "", // 计划完成日期
              "ebsDataId": "", // EBS数据ID
              "gcfjebsid": "", // 工程分解结构ID
              "type": "", // 承台类型
              "parentId": "", // 父级ID
              "pierid": "" // 墩台ID
            }
          ],
          "height": "", // 高度
          "verticalCables": [ // 竖向预应力筋列表
            ""
          ],
          "centermileagestr": "", // 中心里程文本
          "ismsd": "", // 是否门式墩
          "gjZkzs": [ // 钻孔桩汇总列表
            {
              "useflag": "", // 是否使用
              "type": "", // 类型
              "isfinish": "", // 完成状态
              "startdate": "", // 实际开始日期
              "finisheddate": "", // 实际完成日期
              "planstartdate": "", // 计划开始日期
              "planenddate": "", // 计划结束日期
              "pierId": "", // 墩台ID
              "name": "", // 名称
              "id": "" // 钻孔桩汇总ID
            }
          ],
          "sequence": "", // 顺序
          "piername": "", // 墩台名称
          "pilearray": "", // 桩基布置
          "gjPierBodys": [ // 墩台身列表
            {
              "planstartdate": "", // 计划开始日期
              "gcfjebsid": "", // 工程分解结构ID
              "planfinishdate": "", // 计划完成日期
              "width": "", // 宽度
              "name": "", // 名称
              "id": "", // 墩台身ID
              "isfinish": "", // 完成状态
              "startdate": "", // 实际开始日期
              "finisheddate": "", // 实际完成日期
              "parentId": "", // 父级ID
              "height": "", // 高度
              "pierid": "" // 墩台ID
            }
          ],
          "gjArchs": [ // 拱结构列表
            ""
          ],
          "centermileage": "", // 中心里程
          "tsid": "" // T构ID
        }
      ],
      "gjOrdinarys": [ // 简支梁数据列表
        {
          "jsdate": "", // 架设日期
          "name": "", // 名称
          "startnum": "", // 起始编号
          "id": "", // 简支梁ID
          "isfinish": "", // 完成状态
          "endnum": "" // 结束编号
        }
      ],
      "gjDclDatas": [ // 其他桥梁构件数据列表
        ""
      ]
    },
    "planEndTime": "" // 计划结束时间
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-桥梁形象化>)
