# 获取综合结论确认信息

**接口地址**：`/znjz/ibp-service/api/geological/forecasting/getZhjlConfirmInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：获取综合结论确认信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 工程部、项目、标段、构筑物或工点 ID | body | true | string | string |
| type | 节点类型：1-工程部、2-项目、3-标段、4-构筑物、12-工点 | body | true | integer(int32) | integer(int32) |
| grade | 确认状态：-1-全部 | body | false | integer(int32) | integer(int32) |
| pageNo | 页码，从 1 开始 | body | true | integer(int32) | integer(int32) |
| pageNum | 每页记录数 | body | true | integer(int32) | integer(int32) |
| sectionId | 标段 ID，节点类型为 4 或 12 时传入 | body | false | string | string |
| startDate | 开始时间 | body | false | string | string |
| endDate | 结束时间 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListZhjlConfirmInfoVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ZhjlConfirmInfoVo |
| └─ id | 综合结论记录 ID | string | string |
| └─ rowss | 序号 | string | string |
| └─ projectid | 项目 ID | string | string |
| └─ projectname | 项目名称 | string | string |
| └─ sectionid | 标段 ID | string | string |
| └─ sectionname | 标段名称 | string | string |
| └─ buildid | 构筑物 ID | string | string |
| └─ buildname | 构筑物名称 | string | string |
| └─ siteid | 工点 ID | string | string |
| └─ sitename | 工点名称 | string | string |
| └─ dkname | 里程冠号 | string | string |
| └─ warnsdkilo | 综合报告起始里程 | string | string |
| └─ warnedkilo | 综合报告结束里程 | string | string |
| └─ start | 起始里程原始值 | string | string |
| └─ end | 结束里程原始值 | string | string |
| └─ warntime | 预报时间 | string | string |
| └─ warngrade | 风险类别编码 1:红色；2:黄色；0:绿色 | string | string |
| └─ warnrisklevel | 风险等级编码，多个值以 # 分隔()1:破碎带(含断层、节理密集带、不整合接触带、褶皱扭曲带破碎岩等)；2:岩溶；3:瓦斯；4:涌水；5:突泥；6:地应力；7:采空区，8:岩爆，9：掉块，10：塌方，11：大变形，12：高地温，13：有毒有害气体，14：活动断裂，15：蚀变带，16：无岩爆，17：轻微岩爆，18：中等岩爆，19：强烈岩爆，20：极强岩爆 0：其他(绿色 情况下 风险类型 0 代表无；其他颜色 0代表 其他 风险类型；多个预警风险类别用 “#”符号分隔，如:1#2#3) | string | string |
| └─ method | 探测方法编码，多个值以英文逗号分隔 | string | string |
| └─ islook | 是否确认：1-已确认 | string | string |
| └─ fileurl | 附件文件 ID | string | string |
| └─ nums | 返回数量原始值 | string | string |
| └─ jlid | 关联记录 ID | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 综合结论记录 ID
      "rowss": "", // 序号
      "projectid": "", // 项目 ID
      "projectname": "", // 项目名称
      "sectionid": "", // 标段 ID
      "sectionname": "", // 标段名称
      "buildid": "", // 构筑物 ID
      "buildname": "", // 构筑物名称
      "siteid": "", // 工点 ID
      "sitename": "", // 工点名称
      "dkname": "", // 里程冠号
      "warnsdkilo": "", // 综合报告起始里程
      "warnedkilo": "", // 综合报告结束里程
      "start": "", // 起始里程原始值
      "end": "", // 结束里程原始值
      "warntime": "", // 预报时间
      "warngrade": "", // 风险类别编码 1:红色；2:黄色；0:绿色
      "warnrisklevel": "", // 风险等级编码，多个值以 # 分隔()1:破碎带(含断层、节理密集带、不整合接触带、褶皱扭曲带破碎岩等)；2:岩溶；3:瓦斯；4:涌水；5:突泥；6:地应力；7:采空区，8:岩爆，9：掉块，10：塌方，11：大变形，12：高地温，13：有毒有害气体，14：活动断裂，15：蚀变带，16：无岩爆，17：轻微岩爆，18：中等岩爆，19：强烈岩爆，20：极强岩爆 0：其他(绿色 情况下 风险类型 0 代表无；其他颜色 0代表 其他 风险类型；多个预警风险类别用 “#”符号分隔，如:1#2#3)
      "method": "", // 探测方法编码，多个值以英文逗号分隔
      "islook": "", // 是否确认：1-已确认
      "fileurl": "", // 附件文件 ID
      "nums": "", // 返回数量原始值
      "jlid": "" // 关联记录 ID
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报>)
