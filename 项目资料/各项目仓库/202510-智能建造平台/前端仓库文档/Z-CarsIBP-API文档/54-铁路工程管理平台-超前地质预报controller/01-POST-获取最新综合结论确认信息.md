# 获取最新综合结论确认信息

**接口地址**：`/znjz/ibp-service/api/geological/getLatestZhjlConfirmInfo`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据工点ID获取预报时间最新的一条综合结论确认信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId |  | query | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultGfZhjlConfirmInfoEntity |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | GfZhjlConfirmInfoEntity | GfZhjlConfirmInfoEntity |
| └─ createTime |  | string(date-time) | string(date-time) |
| └─ updateTime |  | string(date-time) | string(date-time) |
| └─ createBy |  | integer(int64) | integer(int64) |
| └─ updateBy |  | integer(int64) | integer(int64) |
| └─ isDeleted |  | integer(int32) | integer(int32) |
| └─ id | 远程综合结论记录 ID | integer(int64) | integer(int64) |
| └─ rowss | 序号 | string | string |
| └─ projectId | 项目 ID | integer(int64) | integer(int64) |
| └─ projectName | 项目名称 | string | string |
| └─ sectionId | 标段 ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ buildId | 构筑物 ID | integer(int64) | integer(int64) |
| └─ buildName | 构筑物名称 | string | string |
| └─ siteId | 工点 ID | integer(int64) | integer(int64) |
| └─ siteName | 工点名称 | string | string |
| └─ dkname | 里程冠号 | string | string |
| └─ warnSdkilo | 综合报告起始里程 | string | string |
| └─ warnEdkilo | 综合报告结束里程 | string | string |
| └─ startMileage | 分段起始里程 | string | string |
| └─ endMileage | 分段结束里程 | string | string |
| └─ warnTime | 预报时间 | string | string |
| └─ warnGrade | 风险类别 | string | string |
| └─ warnRiskLevel | 风险等级编码，多个值以 # 分隔()1:破碎带(含断层、节理密集带、不整合接触带、褶皱扭曲带破碎岩等)；2:岩溶；3:瓦斯；4:涌水；5:突泥；6:地应力；7:采空区，8:岩爆，9：掉块，10：塌方，11：大变形，12：高地温，13：有毒有害气体，14：活动断裂，15：蚀变带，16：无岩爆，17：轻微岩爆，18：中等岩爆，19：强烈岩爆，20：极强岩爆 0：其他(绿色 情况下 风险类型 0 代表无；其他颜色 0代表 其他 风险类型；多个预警风险类别用 “#”符号分隔，如:1#2#3) | string | string |
| └─ method | 探测方法 | string | string |
| └─ isLook | 是否确认 | string | string |
| └─ fileUrl | 附件文件 ID | string | string |
| └─ nums | 返回数量原始值 | string | string |
| └─ jlId | 关联记录 ID | string | string |
| └─ dateData | 数据同步时间 | string(date-time) | string(date-time) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "createTime": "",
    "updateTime": "",
    "createBy": 0,
    "updateBy": 0,
    "isDeleted": 0,
    "id": 0, // 远程综合结论记录 ID
    "rowss": "", // 序号
    "projectId": 0, // 项目 ID
    "projectName": "", // 项目名称
    "sectionId": 0, // 标段 ID
    "sectionName": "", // 标段名称
    "buildId": 0, // 构筑物 ID
    "buildName": "", // 构筑物名称
    "siteId": 0, // 工点 ID
    "siteName": "", // 工点名称
    "dkname": "", // 里程冠号
    "warnSdkilo": "", // 综合报告起始里程
    "warnEdkilo": "", // 综合报告结束里程
    "startMileage": "", // 分段起始里程
    "endMileage": "", // 分段结束里程
    "warnTime": "", // 预报时间
    "warnGrade": "", // 风险类别
    "warnRiskLevel": "", // 风险等级编码，多个值以 # 分隔()1:破碎带(含断层、节理密集带、不整合接触带、褶皱扭曲带破碎岩等)；2:岩溶；3:瓦斯；4:涌水；5:突泥；6:地应力；7:采空区，8:岩爆，9：掉块，10：塌方，11：大变形，12：高地温，13：有毒有害气体，14：活动断裂，15：蚀变带，16：无岩爆，17：轻微岩爆，18：中等岩爆，19：强烈岩爆，20：极强岩爆 0：其他(绿色 情况下 风险类型 0 代表无；其他颜色 0代表 其他 风险类型；多个预警风险类别用 “#”符号分隔，如:1#2#3)
    "method": "", // 探测方法
    "isLook": "", // 是否确认
    "fileUrl": "", // 附件文件 ID
    "nums": "", // 返回数量原始值
    "jlId": "", // 关联记录 ID
    "dateData": "" // 数据同步时间
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报controller>)
