# 人员管理-工区下包含班组长的班组信息数据下载

**接口地址**：`/znjz/ibp-service/api/PerMage/getCtsTeamList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：人员管理-工区下包含班组长的班组信息数据下载

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| gqId | 工区Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListTeamWorkerInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | TeamWorkerInfoVO |
| └─ teamId | 工班ID | string | string |
| └─ teamName | 工班名称 | string | string |
| └─ bzzCount | 班组长数量 | integer(int32) | integer(int32) |
| └─ workerCount | 工人总数 | integer(int32) | integer(int32) |
| └─ workerList | 工人列表 | array | TeamWorkerDetailVO |
| │ └─ teamId | 工班ID | string | string |
| │ └─ workerId | 工人ID | string | string |
| │ └─ workerName | 工人姓名 | string | string |
| │ └─ workerPhone | 工人电话 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "teamId": "", // 工班ID
      "teamName": "", // 工班名称
      "bzzCount": 0, // 班组长数量
      "workerCount": 0, // 工人总数
      "workerList": [ // 工人列表
        {
          "teamId": "", // 工班ID
          "workerId": "", // 工人ID
          "workerName": "", // 工人姓名
          "workerPhone": "" // 工人电话
        }
      ]
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理接口>)
