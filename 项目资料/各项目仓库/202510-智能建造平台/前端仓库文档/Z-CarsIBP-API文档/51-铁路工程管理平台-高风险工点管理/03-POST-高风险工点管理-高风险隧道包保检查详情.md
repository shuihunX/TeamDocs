# 高风险工点管理-高风险隧道包保检查详情

**接口地址**：`/znjz/ibp-service/api/highRiskSiteMage/gfxsdDetailInfoList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：高风险工点管理-高风险隧道包保检查详情

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| deptId | 对应项目组织ID（1.0的需自行通过算法将id转成2.0的项目组织ID） | body | false | string | string |
| grade | 对象项目组织grade（2.0grade） | body | false | string | string |
| type | 类型（0：建设单位、1：施工单位、2：监理单位，3：设计单位） | body | false | string | string |
| id | 为接口3的id | body | false | string | string |
| date | 查询时间（YYYY年MM月格式） | body | false | string | string |
| name | 包保检查记录中的name字段 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHighRiskGuaranteeDetailVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HighRiskGuaranteeDetailVO |
| └─ name | 单位名称 | string | string |
| └─ date | 查询时间（格式：yyyy年MM月） | string | string |
| └─ projectname | 项目名称 | string | string |
| └─ tunnelname | 隧道名称 | string | string |
| └─ tunnelSize | 隧道长度（米） | string | string |
| └─ sjfxdj | 设计风险等级 | string | string |
| └─ qdlc | 风险段落起点里程 | string | string |
| └─ zdlc | 风险段落终点里程 | string | string |
| └─ fxdj | 段落风险等级 | string | string |
| └─ sgstatus | 段落状态 | string | string |
| └─ bbrname | 包保人姓名（多个用逗号分隔） | string | string |
| └─ bbrport | 包保人职务（多个用逗号分隔，与姓名一一对应） | string | string |
| └─ bbrdate | 包保检查日期（格式：yyyy年MM月dd日-姓名，多个用逗号分隔） | string | string |
| └─ bbrcs | 检查次数 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "name": "", // 单位名称
      "date": "", // 查询时间（格式：yyyy年MM月）
      "projectname": "", // 项目名称
      "tunnelname": "", // 隧道名称
      "tunnelSize": "", // 隧道长度（米）
      "sjfxdj": "", // 设计风险等级
      "qdlc": "", // 风险段落起点里程
      "zdlc": "", // 风险段落终点里程
      "fxdj": "", // 段落风险等级
      "sgstatus": "", // 段落状态
      "bbrname": "", // 包保人姓名（多个用逗号分隔）
      "bbrport": "", // 包保人职务（多个用逗号分隔，与姓名一一对应）
      "bbrdate": "", // 包保检查日期（格式：yyyy年MM月dd日-姓名，多个用逗号分隔）
      "bbrcs": "" // 检查次数
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-高风险工点管理>)
