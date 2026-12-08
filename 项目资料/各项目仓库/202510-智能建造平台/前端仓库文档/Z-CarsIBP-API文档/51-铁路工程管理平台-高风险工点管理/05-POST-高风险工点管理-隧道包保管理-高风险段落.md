# 高风险工点管理-隧道包保管理-高风险段落

**接口地址**：`/znjz/ibp-service/api/highRiskSiteMage/gfxDlList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：高风险工点管理-隧道包保管理-高风险段落

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| xcsgzt | 状态（正在通过、尚未通过、已通过），不传查所有状态 | body | false | string | string |
| qdlc | 里程段落（模糊查询），可不传 | body | false | string | string |
| projectId | 项目id，可不传 | body | false | string | string |
| tunnelId | 隧道id，可不传 | body | false | string | string |
| deptId | 项目组织id | body | false | string | string |
| grade | 项目组织grade | body | false | string | string |
| current | 当前页 | body | false | integer(int32) | integer(int32) |
| size | 每页显示条数 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageHighRiskTunnelSectionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 高风险隧道段落安全风险管理清单分页响应 | PageHighRiskTunnelSectionVO | PageHighRiskTunnelSectionVO |
| └─ records | 记录列表 | array | HighRiskTunnelSectionVO |
| │ └─ id | 段落ID | string | string |
| │ └─ remark | 备注 | string | string |
| │ └─ sf1 | 工管中心项目组织ID | string | string |
| │ └─ sf2 | 工管中心盯控部门ID | string | string |
| │ └─ sf3 | 建设单位ID | string | string |
| │ └─ sf4 | 对应指挥部ID | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ tunnelId | 隧道ID | string | string |
| │ └─ tunnelName | 隧道名称 | string | string |
| │ └─ zdfzkd | 隧道类型(正洞/辅助坑道) | string | string |
| │ └─ cspf | 风险等级 | string | string |
| │ └─ qdlc | 起点里程 | string | string |
| │ └─ zdlc | 终点里程 | string | string |
| │ └─ fxdj | 风险等级 | string | string |
| │ └─ fxsj | 风险事件 | string | string |
| │ └─ fkcs | 防控措施(多个用逗号分隔) | string | string |
| │ └─ bbSgId | 对应施工单位ID | string | string |
| │ └─ bbJlId | 对应监理单位ID | string | string |
| │ └─ bbSjId | 对应设计单位ID | string | string |
| │ └─ sort | 序号 | string | string |
| │ └─ sgstarttime | 段落开始施工时间 | string | string |
| │ └─ sgendtime | 段落结束施工时间 | string | string |
| │ └─ xcfxsj | 现场风险事件 | string | string |
| │ └─ xcfkcs | 现场防控措施(多个用逗号分隔) | string | string |
| │ └─ xcsfyc | 是否异常 | string | string |
| │ └─ xcsgzt | 段落状态 | string | string |
| │ └─ sgbbr | 施工单位包保人 | string | string |
| │ └─ sgbbzw | 施工单位包保人职务 | string | string |
| │ └─ sgbbphone | 施工单位包保人电话 | string | string |
| │ └─ cspfdj | 现场风险等级 | string | string |
| └─ total | 总条数 | integer(int32) | integer(int32) |
| └─ size | 每页显示条数 | integer(int32) | integer(int32) |
| └─ current | 当前页 | integer(int32) | integer(int32) |
| └─ pages | 总页数 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 高风险隧道段落安全风险管理清单分页响应
    "records": [ // 记录列表
      {
        "id": "", // 段落ID
        "remark": "", // 备注
        "sf1": "", // 工管中心项目组织ID
        "sf2": "", // 工管中心盯控部门ID
        "sf3": "", // 建设单位ID
        "sf4": "", // 对应指挥部ID
        "projectId": "", // 项目ID
        "projectName": "", // 项目名称
        "tunnelId": "", // 隧道ID
        "tunnelName": "", // 隧道名称
        "zdfzkd": "", // 隧道类型(正洞/辅助坑道)
        "cspf": "", // 风险等级
        "qdlc": "", // 起点里程
        "zdlc": "", // 终点里程
        "fxdj": "", // 风险等级
        "fxsj": "", // 风险事件
        "fkcs": "", // 防控措施(多个用逗号分隔)
        "bbSgId": "", // 对应施工单位ID
        "bbJlId": "", // 对应监理单位ID
        "bbSjId": "", // 对应设计单位ID
        "sort": "", // 序号
        "sgstarttime": "", // 段落开始施工时间
        "sgendtime": "", // 段落结束施工时间
        "xcfxsj": "", // 现场风险事件
        "xcfkcs": "", // 现场防控措施(多个用逗号分隔)
        "xcsfyc": "", // 是否异常
        "xcsgzt": "", // 段落状态
        "sgbbr": "", // 施工单位包保人
        "sgbbzw": "", // 施工单位包保人职务
        "sgbbphone": "", // 施工单位包保人电话
        "cspfdj": "" // 现场风险等级
      }
    ],
    "total": 0, // 总条数
    "size": 0, // 每页显示条数
    "current": 0, // 当前页
    "pages": 0 // 总页数
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-高风险工点管理>)
