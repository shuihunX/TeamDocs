# 高风险工点管理-高风险隧道包保检查记录

**接口地址**：`/znjz/ibp-service/api/highRiskSiteMage/gfxsdinfoList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：高风险工点管理-高风险隧道包保检查记录

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| deptId | 项目组织id | body | false | string | string |
| grade | 项目组织grade | body | false | string | string |
| type | 类型（0：建设单位、1：施工单位、2：监理单位，3：设计单位） | body | false | string | string |
| date | 查询时间（YYYY-MM格式） | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHighRiskGuaranteeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HighRiskGuaranteeVO |
| └─ id | ID（建设单位对应项目组织id，参建单位对应参建单位ID） | string | string |
| └─ uuid | 对应单位项目组织ID | string | string |
| └─ name | 单位名称 | string | string |
| └─ date | 查询时间（格式：yyyy年MM月） | string | string |
| └─ yjCount | 应查段落数 | string | string |
| └─ sjCount | 实际检查段落数 | string | string |
| └─ sort | 序号 | number(double) | number(double) |
| └─ count | 检查次数 | integer(int32) | integer(int32) |
| └─ zb | 包保兑现率（百分比格式） | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // ID（建设单位对应项目组织id，参建单位对应参建单位ID）
      "uuid": "", // 对应单位项目组织ID
      "name": "", // 单位名称
      "date": "", // 查询时间（格式：yyyy年MM月）
      "yjCount": "", // 应查段落数
      "sjCount": "", // 实际检查段落数
      "sort": 0, // 序号
      "count": 0, // 检查次数
      "zb": "" // 包保兑现率（百分比格式）
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-高风险工点管理>)
