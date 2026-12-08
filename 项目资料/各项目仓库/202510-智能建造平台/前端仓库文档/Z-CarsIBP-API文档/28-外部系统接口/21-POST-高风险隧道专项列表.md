# 高风险隧道专项列表

**接口地址**：`/znjz/ibp-service/api/zndx/highRiskTunnelSpecialPage`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目或标段查询高风险隧道专项表格

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| projectId | 项目ID | body | false | string | string |
| sectionId | 标段ID | body | false | string | string |
| initialRiskLevel | 初设批复等级 | body | false | string | string |
| riskStatus | 风险状态 | body | false | string | string |
| designRiskLevel | 设计风险等级 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultHighRiskTunnelSpecialRowVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultHighRiskTunnelSpecialRowVO | PageResultHighRiskTunnelSpecialRowVO |
| └─ records | 数据列表 | array | HighRiskTunnelSpecialRowVO |
| │ └─ index | 序号 | integer(int64) | integer(int64) |
| │ └─ id | 隧道分组ID | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ tunnelId | 隧道ID | string | string |
| │ └─ tunnelName | 隧道名称 | string | string |
| │ └─ tunnelSize | 当前掌子面里程汇总 | string | string |
| │ └─ highRiskParagraphTotalLength | 高风险段落总长，单位米 | number | number |
| │ └─ highRiskParagraphFootageTotal | 高风险段落进尺合计，单位米 | number | number |
| │ └─ paragraphs | 高风险段落列表 | array | HighRiskTunnelSpecialParagraphVO |
| │ │ └─ id | 段落ID | string | string |
| │ │ └─ highRiskMileage | 高风险段落里程 | string | string |
| │ │ └─ currentWorkingFaceMileage | 当前掌子面里程 | string | string |
| │ │ └─ highRiskParagraphLength | 高风险段落总长，单位米 | number | number |
| │ │ └─ highRiskParagraphFootage | 高风险段落已进尺，单位米 | number | number |
| │ │ └─ siteFootages | 高风险段落工点进尺明细 | array | HighRiskParagraphFootageVO |
| │ │ │ └─ workingFaceMileage | 当前掌子面里程 | string | string |
| │ │ │ └─ siteName | 工点名称 | string | string |
| │ │ │ └─ siteStartMileage | 工点起始里程 | string | string |
| │ │ │ └─ siteEndMileage | 工点结束里程 | string | string |
| │ │ │ └─ highRiskParagraphSiteFootage | 高风险段落工点进尺 | number | number |
| │ │ └─ initialRiskLevel | 初设批复等级 | string | string |
| │ │ └─ designRiskLevel | 设计风险等级 | string | string |
| │ │ └─ riskFactors | 风险因素 | string | string |
| │ │ └─ preventionMeasures | 防控措施 | string | string |
| │ │ └─ riskStatus | 风险状态 | string | string |
| │ └─ baseBuildId | 基础平台构造物ID | string | string |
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
        "index": 0, // 序号
        "id": "", // 隧道分组ID
        "projectId": "", // 项目ID
        "sectionId": "", // 标段ID
        "sectionName": "", // 标段名称
        "tunnelId": "", // 隧道ID
        "tunnelName": "", // 隧道名称
        "tunnelSize": "", // 当前掌子面里程汇总
        "highRiskParagraphTotalLength": 0, // 高风险段落总长，单位米
        "highRiskParagraphFootageTotal": 0, // 高风险段落进尺合计，单位米
        "paragraphs": [ // 高风险段落列表
          {
            "id": "", // 段落ID
            "highRiskMileage": "", // 高风险段落里程
            "currentWorkingFaceMileage": "", // 当前掌子面里程
            "highRiskParagraphLength": 0, // 高风险段落总长，单位米
            "highRiskParagraphFootage": 0, // 高风险段落已进尺，单位米
            "siteFootages": [ // 高风险段落工点进尺明细
              {
                "workingFaceMileage": "", // 当前掌子面里程
                "siteName": "", // 工点名称
                "siteStartMileage": "", // 工点起始里程
                "siteEndMileage": "", // 工点结束里程
                "highRiskParagraphSiteFootage": 0 // 高风险段落工点进尺
              }
            ],
            "initialRiskLevel": "", // 初设批复等级
            "designRiskLevel": "", // 设计风险等级
            "riskFactors": "", // 风险因素
            "preventionMeasures": "", // 防控措施
            "riskStatus": "" // 风险状态
          }
        ],
        "baseBuildId": "" // 基础平台构造物ID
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

[返回目录](<../目录.md#tag-外部系统接口>)
