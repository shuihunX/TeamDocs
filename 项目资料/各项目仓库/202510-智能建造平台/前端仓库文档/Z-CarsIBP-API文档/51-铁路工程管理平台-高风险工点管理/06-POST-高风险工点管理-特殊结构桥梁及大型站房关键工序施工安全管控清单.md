# 高风险工点管理-特殊结构桥梁及大型站房关键工序施工安全管控清单

**接口地址**：`/znjz/ibp-service/api/highRiskSiteMage/getQiaoliangZhanfangList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：高风险工点管理-特殊结构桥梁及大型站房关键工序施工安全管控清单

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| deptId | 项目组织id | body | false | string | string |
| grade | 项目组织grade | body | false | string | string |
| projectId | 项目id（不传则查所有项目） | body | false | string | string |
| gdId | 桥梁/大型站房id | body | false | string | string |
| month | 查询时间（YYYY年MM月格式） | body | false | string | string |
| current | 当前页 | body | false | integer(int32) | integer(int32) |
| size | 每页显示条数 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageSpecialBridgeStationControlVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 特殊结构桥梁及大型站房关键工序施工安全管控清单 | PageSpecialBridgeStationControlVO | PageSpecialBridgeStationControlVO |
| └─ records | 记录列表 | array | SpecialBridgeStationControlVO |
| │ └─ id | 关键工序ID | string | string |
| │ └─ unitname | 单位名称 | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ gdId | 桥梁/大型站房ID | string | string |
| │ └─ gdName | 桥梁/大型站房名称 | string | string |
| │ └─ gjgxName | 关键工序名称 | string | string |
| │ └─ gggmtype | 主跨 | string | string |
| │ └─ gggmsize | 跨度 | string | string |
| │ └─ startTime | 开始时间 | string | string |
| │ └─ endTime | 结束时间 | string | string |
| │ └─ gjgxType | 关键工序类型 | string | string |
| │ └─ projectSord | 项目序号 | string | string |
| │ └─ gdSord | 桥梁/大型站房序号 | string | string |
| │ └─ gjgxStatus | 关键工序施工状态 | string | string |
| │ └─ type | 类型(桥梁/站房) | string | string |
| │ └─ isZxfapf | 是否批复 | string | string |
| │ └─ zytjqrUnit | 作业条件确认单位 | string | string |
| │ └─ zytjqrName | 作业条件确认单位负责人姓名 | string | string |
| │ └─ zytjqrZw | 作业条件确认单位负责人职务 | string | string |
| │ └─ zytjqrTime | 作业条件确认时间 | string | string |
| │ └─ sf1 | 扩展字段1 | string | string |
| │ └─ sf2 | 扩展字段2 | string | string |
| │ └─ sf3 | 扩展字段3 | string | string |
| │ └─ remark | 备注 | string | string |
| │ └─ ggzxdkbm | 工管中心盯控部门 | string | string |
| │ └─ jsid | 建设单位ID | string | string |
| │ └─ jsname | 建设单位名称 | string | string |
| │ └─ jsbbname | 建设单位跟班人姓名 | string | string |
| │ └─ jspost | 建设单位跟班人职务 | string | string |
| │ └─ jsTime | 建设单位跟班时间 | string | string |
| │ └─ sgid | 施工单位ID | string | string |
| │ └─ sgname | 施工单位名称 | string | string |
| │ └─ sgbbrname | 施工单位跟班人姓名 | string | string |
| │ └─ sgpost | 施工单位跟班人职务 | string | string |
| │ └─ sgTime | 施工单位跟班时间 | string | string |
| │ └─ jlid | 监理单位ID | string | string |
| │ └─ jlname | 监理单位名称 | string | string |
| │ └─ jlbbrname | 监理单位跟班人姓名 | string | string |
| │ └─ jlpost | 监理单位跟班人职务 | string | string |
| │ └─ jlTime | 监理单位跟班时间 | string | string |
| │ └─ sjid | 设计单位ID | string | string |
| │ └─ sjname | 设计单位名称 | string | string |
| │ └─ sjbbrname | 设计单位跟班人姓名 | string | string |
| │ └─ sjpost | 设计单位跟班人职务 | string | string |
| │ └─ sjTime | 设计单位跟班时间 | string | string |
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
  "data": { // 特殊结构桥梁及大型站房关键工序施工安全管控清单
    "records": [ // 记录列表
      {
        "id": "", // 关键工序ID
        "unitname": "", // 单位名称
        "projectId": "", // 项目ID
        "projectName": "", // 项目名称
        "gdId": "", // 桥梁/大型站房ID
        "gdName": "", // 桥梁/大型站房名称
        "gjgxName": "", // 关键工序名称
        "gggmtype": "", // 主跨
        "gggmsize": "", // 跨度
        "startTime": "", // 开始时间
        "endTime": "", // 结束时间
        "gjgxType": "", // 关键工序类型
        "projectSord": "", // 项目序号
        "gdSord": "", // 桥梁/大型站房序号
        "gjgxStatus": "", // 关键工序施工状态
        "type": "", // 类型(桥梁/站房)
        "isZxfapf": "", // 是否批复
        "zytjqrUnit": "", // 作业条件确认单位
        "zytjqrName": "", // 作业条件确认单位负责人姓名
        "zytjqrZw": "", // 作业条件确认单位负责人职务
        "zytjqrTime": "", // 作业条件确认时间
        "sf1": "", // 扩展字段1
        "sf2": "", // 扩展字段2
        "sf3": "", // 扩展字段3
        "remark": "", // 备注
        "ggzxdkbm": "", // 工管中心盯控部门
        "jsid": "", // 建设单位ID
        "jsname": "", // 建设单位名称
        "jsbbname": "", // 建设单位跟班人姓名
        "jspost": "", // 建设单位跟班人职务
        "jsTime": "", // 建设单位跟班时间
        "sgid": "", // 施工单位ID
        "sgname": "", // 施工单位名称
        "sgbbrname": "", // 施工单位跟班人姓名
        "sgpost": "", // 施工单位跟班人职务
        "sgTime": "", // 施工单位跟班时间
        "jlid": "", // 监理单位ID
        "jlname": "", // 监理单位名称
        "jlbbrname": "", // 监理单位跟班人姓名
        "jlpost": "", // 监理单位跟班人职务
        "jlTime": "", // 监理单位跟班时间
        "sjid": "", // 设计单位ID
        "sjname": "", // 设计单位名称
        "sjbbrname": "", // 设计单位跟班人姓名
        "sjpost": "", // 设计单位跟班人职务
        "sjTime": "" // 设计单位跟班时间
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
