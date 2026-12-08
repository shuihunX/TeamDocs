# 获取项目机械设备详细信息列表(table)

**接口地址**：`/znjz/ibp-service/api/project-worker-machine/machine/table`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取项目下所有机械设备的详细信息，包括标段名称、专业类别、机械名称、生产厂家、机械来源、机械状态、进场时间、大机操作手等

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| pageNum |  | query | true | integer(int32) | integer(int32) |
| pageSize |  | query | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultProMachineDetailVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultProMachineDetailVo | PageResultProMachineDetailVo |
| └─ records | 数据列表 | array | ProMachineDetailVo |
| │ └─ projectsectionName | 标段名称 | string | string |
| │ └─ majorKind | 专业类别 | string | string |
| │ └─ equipmentName | 机械名称 | string | string |
| │ └─ manufacturerName | 生产厂家 | string | string |
| │ └─ equipmentSource | 机械来源 | string | string |
| │ └─ equipmentStatus | 机械状态 | string | string |
| │ └─ approachTime | 进场时间 | string | string |
| │ └─ operator | 大机操作手 | string | string |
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
        "projectsectionName": "", // 标段名称
        "majorKind": "", // 专业类别
        "equipmentName": "", // 机械名称
        "manufacturerName": "", // 生产厂家
        "equipmentSource": "", // 机械来源
        "equipmentStatus": "", // 机械状态
        "approachTime": "", // 进场时间
        "operator": "" // 大机操作手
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

[返回目录](<../目录.md#tag-项目汇总-资源配置>)
