# 根据节点ID和节点类型获取特殊结构预警信息

**接口地址**：`/znjz/ibp-service/api/bridges/findDifficultBridge`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据节点ID和节点类型获取特殊结构预警信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| nodeId | 节点ID | body | true | string | string |
| nodeType | 节点类型，3-项目，4-标段 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListDifficultBridgeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | DifficultBridgeVO |
| └─ area | 地区 | string | string |
| └─ beamdeduceday | 架梁推演天数 | integer(int32) | integer(int32) |
| └─ buildid | 构筑物id | string | string |
| └─ buildname | 构筑物名称 | string | string |
| └─ centerMileage | 中心里程 | string | string |
| └─ completionrate | 完成比例 | string | string |
| └─ constructiontype | 施工类型，0-悬浇，1-支架现浇 | integer(int32) | integer(int32) |
| └─ deducedate | 推演完成日期 | string | string |
| └─ deduceplanday | 推演计划天数 | integer(int32) | integer(int32) |
| └─ evaluate | 进度评价，0-正常，1-滞后，2-严重滞后 | integer(int32) | integer(int32) |
| └─ length | 长度 | string | string |
| └─ passdate | 架梁计划时间 | string | string |
| └─ planfinishdate | 计划完成日期 | string | string |
| └─ planstartdate | 计划开始日期 | string | string |
| └─ projectid | 项目id | string | string |
| └─ projectname | 项目名称 | string | string |
| └─ sectionid | 标段id | string | string |
| └─ sectionname | 标段名称 | string | string |
| └─ siteId | 工点id | string | string |
| └─ structureid | 特殊结构id | integer(int32) | integer(int32) |
| └─ structurename | 特殊结构名称 | string | string |
| └─ triggerid | 触发器ID | string | string |
| └─ triggername | 当前施工阶段 | string | string |
| └─ type | 特殊结构分类：1-连续梁，2-斜拉桥，3-连续梁拱，4-道岔梁，5-制架（钢筋）预应力混凝土T梁，6-钢桁梁（刚桁拱），10-简支箱梁，11-系杆拱，12-其他特殊梁，17-悬索桥，18-拱桥 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "area": "", // 地区
      "beamdeduceday": 0, // 架梁推演天数
      "buildid": "", // 构筑物id
      "buildname": "", // 构筑物名称
      "centerMileage": "", // 中心里程
      "completionrate": "", // 完成比例
      "constructiontype": 0, // 施工类型，0-悬浇，1-支架现浇
      "deducedate": "", // 推演完成日期
      "deduceplanday": 0, // 推演计划天数
      "evaluate": 0, // 进度评价，0-正常，1-滞后，2-严重滞后
      "length": "", // 长度
      "passdate": "", // 架梁计划时间
      "planfinishdate": "", // 计划完成日期
      "planstartdate": "", // 计划开始日期
      "projectid": "", // 项目id
      "projectname": "", // 项目名称
      "sectionid": "", // 标段id
      "sectionname": "", // 标段名称
      "siteId": "", // 工点id
      "structureid": 0, // 特殊结构id
      "structurename": "", // 特殊结构名称
      "triggerid": "", // 触发器ID
      "triggername": "", // 当前施工阶段
      "type": "" // 特殊结构分类：1-连续梁，2-斜拉桥，3-连续梁拱，4-道岔梁，5-制架（钢筋）预应力混凝土T梁，6-钢桁梁（刚桁拱），10-简支箱梁，11-系杆拱，12-其他特殊梁，17-悬索桥，18-拱桥
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-桥梁形象化>)
