# 按工点下发人员信息

**接口地址**：`/znjz/ibp-service/api/machine/getSiteWorkerIssues`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按工点下发人员信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteCode | 工点编码 | body | true | string | string |
| deviceCode | 设备Id | body | true | string | string |
| pageNum | 页码，默认1 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量，默认5 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultSiteWorkerIssueVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultSiteWorkerIssueVO | PageResultSiteWorkerIssueVO |
| └─ records | 数据列表 | array | SiteWorkerIssueVO |
| │ └─ uuid | 设备平台无序唯一 ID | string | string |
| │ └─ name | 姓名 | string | string |
| │ └─ department | 部门 | string | string |
| │ └─ teamName | 班组 | string | string |
| │ └─ personCategory | 人员细分类型中文描述（建设单位/指挥部/设计单位/监理单位/施工单位管理人员/施工单位作业人员） | string | string |
| │ └─ frontFacePhoto | 人脸识别照片（Base64 + SM4 加密） | string | string |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
      {
        "uuid": "", // 设备平台无序唯一 ID
        "name": "", // 姓名
        "department": "", // 部门
        "teamName": "", // 班组
        "personCategory": "", // 人员细分类型中文描述（建设单位/指挥部/设计单位/监理单位/施工单位管理人员/施工单位作业人员）
        "frontFacePhoto": "" // 人脸识别照片（Base64 + SM4 加密）
      }
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)
