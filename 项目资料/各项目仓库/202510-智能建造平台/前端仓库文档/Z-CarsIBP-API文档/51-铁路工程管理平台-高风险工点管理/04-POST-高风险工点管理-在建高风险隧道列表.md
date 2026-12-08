# 高风险工点管理-在建高风险隧道列表

**接口地址**：`/znjz/ibp-service/api/highRiskSiteMage/gfxgdList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：高风险工点管理-在建高风险隧道列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| deptId | 对应项目组织ID（1.0的需自行通过算法将id转成2.0的项目组织ID） | body | false | string | string |
| grade | 对象项目组织grade（2.0grade） | body | false | string | string |
| type | 类型，为空则查询全部（重大，较大） | body | false | string | string |
| monthTime | 查询时间（YYYY年MM月格式） | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHighRiskSiteVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HighRiskSiteVO |
| └─ projectid | 项目ID（与基础平台项目ID不一致） | string | string |
| └─ projectname | 项目名称 | string | string |
| └─ projecttype | 铁路类型 | string | string |
| └─ projectcode | 项目序号 | string | string |
| └─ tunnelid | 隧道ID | string | string |
| └─ tunnelname | 隧道名称 | string | string |
| └─ tunnelSize | 隧道长度（米） | string | string |
| └─ sjfxdj | 设计风险等级 | string | string |
| └─ tunnelcode | 隧道序号 | string | string |
| └─ sf8 | 隧道施工状态 | string | string |
| └─ sf9 | 隧道贯通时间 | string | string |
| └─ ggzxdkbm | 工管中心盯控部门 | string | string |
| └─ jsname | 建设单位名称 | string | string |
| └─ sgname | 施工单位名称 | string | string |
| └─ jlname | 监理单位名称 | string | string |
| └─ sjname | 设计单位名称 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "projectid": "", // 项目ID（与基础平台项目ID不一致）
      "projectname": "", // 项目名称
      "projecttype": "", // 铁路类型
      "projectcode": "", // 项目序号
      "tunnelid": "", // 隧道ID
      "tunnelname": "", // 隧道名称
      "tunnelSize": "", // 隧道长度（米）
      "sjfxdj": "", // 设计风险等级
      "tunnelcode": "", // 隧道序号
      "sf8": "", // 隧道施工状态
      "sf9": "", // 隧道贯通时间
      "ggzxdkbm": "", // 工管中心盯控部门
      "jsname": "", // 建设单位名称
      "sgname": "", // 施工单位名称
      "jlname": "", // 监理单位名称
      "sjname": "" // 设计单位名称
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-高风险工点管理>)
