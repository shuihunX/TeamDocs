# 获取项目机械设备统计信息

**接口地址**：`/znjz/ibp-service/api/project-worker-machine/machine`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取项目机械设备统计信息，包括机械设备总数、专业设备数量、桥梁设备数量等

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultProMachineVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | ProMachineVo | ProMachineVo |
| └─ totalMachineCount | 机械设备总数 | integer(int32) | integer(int32) |
| └─ specializedMachineCount | 专业设备数量 | integer(int32) | integer(int32) |
| └─ otherMachineCount | 其他设备数量 | integer(int32) | integer(int32) |
| └─ majorMachineList | 按专业类型统计的设备列表 | array | ProMachineMajorVo |
| │ └─ majorKind | 专业类型名称 | string | string |
| │ └─ count | 设备数量 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "totalMachineCount": 0, // 机械设备总数
    "specializedMachineCount": 0, // 专业设备数量
    "otherMachineCount": 0, // 其他设备数量
    "majorMachineList": [ // 按专业类型统计的设备列表
      {
        "majorKind": "", // 专业类型名称
        "count": 0 // 设备数量
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-项目汇总-资源配置>)
