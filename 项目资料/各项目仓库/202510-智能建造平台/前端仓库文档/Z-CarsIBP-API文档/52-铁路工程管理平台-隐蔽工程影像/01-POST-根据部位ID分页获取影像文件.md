# 根据部位ID分页获取影像文件

**接口地址**：`/znjz/ibp-service/api/hid/imaging/getPageFilesByEbsList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据工点ID、部位ID、里程分页获取影像文件

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| action |  | body | false | string | string |
| projectid | 项目ID | body | true | string | string |
| siteid | 工点ID | body | true | string | string |
| partid | 工程实体分解部位ID | body | false | string | string |
| pageindex | 页码 | body | true | string | string |
| pagesize | 页码大小 必填 页码最大值为 50； | body | true | string | string |
| starttime | 开始时间 | body | true | string | string |
| endtime | 结束时间 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHEIPageFilesByEbsVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HEIPageFilesByEbsVo |
| └─ filename | 文件名称 | string | string |
| └─ pjName | 工程名称 | string | string |
| └─ pjId | 工程ID | string | string |
| └─ seName | 标段名称 | string | string |
| └─ seId | 标段ID | string | string |
| └─ specName | 专业名称 | string | string |
| └─ paId | 工点ID | string | string |
| └─ paName | 工点名称 | string | string |
| └─ partId | 部位ID | string | string |
| └─ partName | 部位名称 | string | string |
| └─ constructionUnit | 施工单位 | string | string |
| └─ supervisionUnit | 监理单位 | string | string |
| └─ checkContent | 检查内容 | string | string |
| └─ shootingRange | 拍摄里程 | string | string |
| └─ shootDate | 拍摄时间 | string | string |
| └─ inspector | 检查人员 | string | string |
| └─ supervisor | 监理人员 | string | string |
| └─ constructor | 施工人员 | string | string |
| └─ resolutionRatio | 分辨率 | string | string |
| └─ archiveUser | 归档人 | string | string |
| └─ archiveDate | 归档时间 | string | string |
| └─ fileLength | 文件大小 | integer(int64) | integer(int64) |
| └─ browseURL | 文件浏览地址 | string | string |
| └─ documentId | 文档ID | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "filename": "", // 文件名称
      "pjName": "", // 工程名称
      "pjId": "", // 工程ID
      "seName": "", // 标段名称
      "seId": "", // 标段ID
      "specName": "", // 专业名称
      "paId": "", // 工点ID
      "paName": "", // 工点名称
      "partId": "", // 部位ID
      "partName": "", // 部位名称
      "constructionUnit": "", // 施工单位
      "supervisionUnit": "", // 监理单位
      "checkContent": "", // 检查内容
      "shootingRange": "", // 拍摄里程
      "shootDate": "", // 拍摄时间
      "inspector": "", // 检查人员
      "supervisor": "", // 监理人员
      "constructor": "", // 施工人员
      "resolutionRatio": "", // 分辨率
      "archiveUser": "", // 归档人
      "archiveDate": "", // 归档时间
      "fileLength": 0, // 文件大小
      "browseURL": "", // 文件浏览地址
      "documentId": "" // 文档ID
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隐蔽工程影像>)
