# 获取班前讲话数据列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/meeting/speak/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID、标段ID和时间范围查询班前讲话数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectIds | 项目ID列表 | body | false | array | string |
| segmentIds | 标段ID列表 | body | false | array | string |
| pageNum | 当前页码 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页大小 | body | false | integer(int32) | integer(int32) |
| startTime | 开始时间 | body | false | string | string |
| endTime | 结束时间 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListMeetingSpeakVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | MeetingSpeakVo |
| └─ id | 记录ID | string | string |
| └─ projectId | 项目ID | string | string |
| └─ projectName | 项目名称 | string | string |
| └─ segmentId | 标段ID | string | string |
| └─ segmentName | 标段名称 | string | string |
| └─ gqId | 工区ID | string | string |
| └─ gqName | 工区名称 | string | string |
| └─ gridId | 网格ID | string | string |
| └─ gridName | 网格名称 | string | string |
| └─ teamId | 班组 | string | string |
| └─ teamName | 班组名称 | string | string |
| └─ constructionTime | 施工时间 | string | string |
| └─ constructionContent | 施工内容 | string | string |
| └─ conferee | 参会人员 | string | string |
| └─ uploadName | 上传人姓名 | string | string |
| └─ uploadPostName | 上传人岗位名称 | string | string |
| └─ uploadTime | 上传时间 | string | string |
| └─ speakerStartTime | 讲话开始时间 | string | string |
| └─ speakerEndTime | 讲话结束时间 | string | string |
| └─ workContent | 工作内容（HTML格式） | string | string |
| └─ createTime | 创建时间 | string | string |
| └─ workerId | 工人ID | string | string |
| └─ workerName | 工人姓名 | string | string |
| └─ gridType | 网格类型 | integer(int32) | integer(int32) |
| └─ gridCode | 网格编码 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 2026820084301516801, // 记录ID
      "projectId": 1000000000000141605, // 项目ID
      "projectName": "新建长沙至赣州高速铁路江西段", // 项目名称
      "segmentId": 1000000000001435406, // 标段ID
      "segmentName": "中铁三局CGJXZQ-3标", // 标段名称
      "gqId": 1976994235744325632, // 工区ID
      "gqName": "三工区", // 工区名称
      "gridId": 2026654878902517762, // 网格ID
      "gridName": "东路隧道进口", // 网格名称
      "teamId": 1992051615562293249, // 班组
      "teamName": "东路进口隧道专业队", // 班组名称
      "constructionTime": "2026-02-26", // 施工时间
      "constructionContent": "东路隧道进口正洞:掌子面开挖支护;东路隧道进口洞门（含明洞）:仰拱衬砌", // 施工内容
      "conferee": "陈明泽", // 参会人员
      "uploadName": "李春炎", // 上传人姓名
      "uploadPostName": "领工员", // 上传人岗位名称
      "uploadTime": "2026-02-26 08:42:18", // 上传时间
      "speakerStartTime": "2026-02-26 07:31:00", // 讲话开始时间
      "speakerEndTime": "2026-02-26 07:34:00", // 讲话结束时间
      "workContent": "", // 工作内容（HTML格式）
      "createTime": "2026-02-26 08:42:19", // 创建时间
      "workerId": 1992036329270370305, // 工人ID
      "workerName": "李春炎", // 工人姓名
      "gridType": 1, // 网格类型
      "gridCode": "XGGJ01SG03GQ03Z01" // 网格编码
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全穿透式>)
