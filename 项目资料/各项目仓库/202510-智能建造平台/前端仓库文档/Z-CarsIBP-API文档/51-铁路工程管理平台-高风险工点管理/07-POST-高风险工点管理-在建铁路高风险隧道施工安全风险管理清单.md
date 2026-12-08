# 高风险工点管理-在建铁路高风险隧道施工安全风险管理清单

**接口地址**：`/znjz/ibp-service/api/highRiskSiteMage/getGfxsdInfoList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：高风险工点管理-在建铁路高风险隧道施工安全风险管理清单

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| deptId | 项目组织id | body | false | string | string |
| grade | 项目组织grade | body | false | string | string |
| projectId | 项目id（不传则查所有项目） | body | false | string | string |
| tunnelId | 隧道id（不传则查所有隧道） | body | false | string | string |
| sdstatus | 施工中、已贯通 | body | false | string | string |
| month | 查询时间（YYYY年MM月格式） | body | false | string | string |
| current | 当前页 | body | false | integer(int32) | integer(int32) |
| size | 每页显示条数 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageHighRiskTunnelDetailVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页围岩量测-报警信息列表接口 | PageHighRiskTunnelDetailVO | PageHighRiskTunnelDetailVO |
| └─ records |  | array | HighRiskTunnelDetailVO |
| │ └─ id | 段落ID | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ projectType | 铁路类型 | string | string |
| │ └─ projectCode | 项目序号 | string | string |
| │ └─ tunnelId | 隧道ID | string | string |
| │ └─ tunnelName | 隧道名称 | string | string |
| │ └─ tunnelSize | 隧道长度(米) | string | string |
| │ └─ sjfxdj | 设计风险等级 | string | string |
| │ └─ tunnelCode | 隧道序号 | string | string |
| │ └─ sdsgStatus | 隧道施工状态 | string | string |
| │ └─ sdgttime | 隧道完工时间 | string | string |
| │ └─ zdfzkd | 隧道类型(正洞/辅助坑道) | string | string |
| │ └─ dlxuhao | 段落序号 | string | string |
| │ └─ qdlc | 段落起点里程 | string | string |
| │ └─ zdlc | 段落终点里程 | string | string |
| │ └─ fxdj | 风险等级 | string | string |
| │ └─ fxsj | 风险事件 | string | string |
| │ └─ fkcs | 防控措施(多个用逗号分隔) | string | string |
| │ └─ sf1 | 工管中心项目组织id | string | string |
| │ └─ sf2 | 工管中心盯控部门Id | string | string |
| │ └─ sf3 | 对接建设单位id | string | string |
| │ └─ sf4 | 扩展字段4 | string | string |
| │ └─ remark | 备注 | string | string |
| │ └─ sgstarttime | 段落开始施工时间 | string | string |
| │ └─ sgendtime | 段落完工时间 | string | string |
| │ └─ sgstatus | 段落状态 | string | string |
| │ └─ xcfxsj | 现场风险事件 | string | string |
| │ └─ xcfkcs | 现场防控措施(多个用逗号分隔) | string | string |
| │ └─ xcsfyc | 现场是否异常 | string | string |
| │ └─ ggzxdkbm | 工管中心盯控部门 | string | string |
| │ └─ jsid | 建设单位ID(多个用逗号分隔) | string | string |
| │ └─ jsname | 建设单位名称 | string | string |
| │ └─ jsbbname | 建设包保人名称(多个用逗号分隔) | string | string |
| │ └─ jspost | 建设单位包保人职务 | string | string |
| │ └─ jsTime | 建设单位包保检查时间 | string | string |
| │ └─ sgid | 施工单位ID(多个用逗号分隔) | string | string |
| │ └─ sgname | 施工单位名称 | string | string |
| │ └─ sgbbrname | 施工单位包保人姓名(多个用逗号分隔) | string | string |
| │ └─ sgpost | 施工单位包保人职务 | string | string |
| │ └─ sgTime | 施工单位包保检查时间 | string | string |
| │ └─ jlid | 监理单位ID(多个用逗号分隔) | string | string |
| │ └─ jlname | 监理单位名称 | string | string |
| │ └─ jlbbrname | 监理单位包保检查人姓名(多个用逗号分隔) | string | string |
| │ └─ jlpost | 监理单位包保检查人职务 | string | string |
| │ └─ jlTime | 监理单位包保检查时间 | string | string |
| │ └─ sjid | 设计单位ID(多个用逗号分隔) | string | string |
| │ └─ sjname | 设计单位名称 | string | string |
| │ └─ sjbbrname | 设计单位包保人姓名(多个用逗号分隔) | string | string |
| │ └─ sjpost | 设计单位包保人职务 | string | string |
| │ └─ sjTime | 设计单位包保人检查时间 | string | string |
| │ └─ dlindex | 段落索引 | string | string |
| └─ total |  | integer(int32) | integer(int32) |
| └─ size |  | integer(int32) | integer(int32) |
| └─ current |  | integer(int32) | integer(int32) |
| └─ pages |  | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页围岩量测-报警信息列表接口
    "records": [
      {
        "id": "", // 段落ID
        "projectId": "", // 项目ID
        "projectName": "", // 项目名称
        "projectType": "", // 铁路类型
        "projectCode": "", // 项目序号
        "tunnelId": "", // 隧道ID
        "tunnelName": "", // 隧道名称
        "tunnelSize": "", // 隧道长度(米)
        "sjfxdj": "", // 设计风险等级
        "tunnelCode": "", // 隧道序号
        "sdsgStatus": "", // 隧道施工状态
        "sdgttime": "", // 隧道完工时间
        "zdfzkd": "", // 隧道类型(正洞/辅助坑道)
        "dlxuhao": "", // 段落序号
        "qdlc": "", // 段落起点里程
        "zdlc": "", // 段落终点里程
        "fxdj": "", // 风险等级
        "fxsj": "", // 风险事件
        "fkcs": "", // 防控措施(多个用逗号分隔)
        "sf1": "", // 工管中心项目组织id
        "sf2": "", // 工管中心盯控部门Id
        "sf3": "", // 对接建设单位id
        "sf4": "", // 扩展字段4
        "remark": "", // 备注
        "sgstarttime": "", // 段落开始施工时间
        "sgendtime": "", // 段落完工时间
        "sgstatus": "", // 段落状态
        "xcfxsj": "", // 现场风险事件
        "xcfkcs": "", // 现场防控措施(多个用逗号分隔)
        "xcsfyc": "", // 现场是否异常
        "ggzxdkbm": "", // 工管中心盯控部门
        "jsid": "", // 建设单位ID(多个用逗号分隔)
        "jsname": "", // 建设单位名称
        "jsbbname": "", // 建设包保人名称(多个用逗号分隔)
        "jspost": "", // 建设单位包保人职务
        "jsTime": "", // 建设单位包保检查时间
        "sgid": "", // 施工单位ID(多个用逗号分隔)
        "sgname": "", // 施工单位名称
        "sgbbrname": "", // 施工单位包保人姓名(多个用逗号分隔)
        "sgpost": "", // 施工单位包保人职务
        "sgTime": "", // 施工单位包保检查时间
        "jlid": "", // 监理单位ID(多个用逗号分隔)
        "jlname": "", // 监理单位名称
        "jlbbrname": "", // 监理单位包保检查人姓名(多个用逗号分隔)
        "jlpost": "", // 监理单位包保检查人职务
        "jlTime": "", // 监理单位包保检查时间
        "sjid": "", // 设计单位ID(多个用逗号分隔)
        "sjname": "", // 设计单位名称
        "sjbbrname": "", // 设计单位包保人姓名(多个用逗号分隔)
        "sjpost": "", // 设计单位包保人职务
        "sjTime": "", // 设计单位包保人检查时间
        "dlindex": "" // 段落索引
      }
    ],
    "total": 0,
    "size": 0,
    "current": 0,
    "pages": 0
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-高风险工点管理>)
