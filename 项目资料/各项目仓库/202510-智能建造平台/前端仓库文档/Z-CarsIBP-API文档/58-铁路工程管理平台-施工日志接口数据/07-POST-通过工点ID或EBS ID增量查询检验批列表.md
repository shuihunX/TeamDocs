# 通过工点ID或EBS ID增量查询检验批列表

**接口地址**：`/znjz/ibp-service/api/construction/log/getListByEbsId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：工点ID和EBS ID至少填写一项，更新时间为空时查询全部数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId | 工点ID，与EBS ID二选一 | body | false | string | string |
| ebsId | EBS ID，与工点ID二选一 | body | false | string | string |
| updateTime | 增量更新时间，格式：yyyy-MM-dd HH:mm:ss | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultInspectionLotListVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | InspectionLotListVO | InspectionLotListVO |
| └─ data | 检验批列表 | array | InspectionLotVO |
| │ └─ id | 检验批ID | string | string |
| │ └─ name | 检验批名称 | string | string |
| │ └─ siteid | 工点ID | string | string |
| │ └─ sectionid | 标段ID | string | string |
| │ └─ subid | 分项工程ID | string | string |
| │ └─ subnamepath | 分项工程路径 | string | string |
| │ └─ statusname | 自检状态名称 | string | string |
| │ └─ fillperson | 填报人 | string | string |
| │ └─ filldate | 填报时间 | string | string |
| │ └─ auditstatus | 审核状态 | string | string |
| │ └─ auditdate | 审核时间 | string | string |
| │ └─ auditusername | 审核人 | string | string |
| │ └─ aowpart | 工程部位 | string | string |
| │ └─ isdelete | 删除标识，0-未删除，1-已删除 | integer(int32) | integer(int32) |
| │ └─ file | 文件地址 | string | string |
| │ └─ updatetime | 更新时间 | string | string |
| │ └─ unitName | 单位工程名称 | string | string |
| │ └─ subProjectName | 分部工程名称 | string | string |
| │ └─ itemProjectName | 分项工程名称 | string | string |
| │ └─ sysbhs | 关联试验报告编号列表 | array | string |
| └─ refreshTime | 下次增量查询使用的更新时间 | string | string |
| └─ extData | 扩展数据 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 检验批列表
      {
        "id": "", // 检验批ID
        "name": "", // 检验批名称
        "siteid": "", // 工点ID
        "sectionid": "", // 标段ID
        "subid": "", // 分项工程ID
        "subnamepath": "", // 分项工程路径
        "statusname": "", // 自检状态名称
        "fillperson": "", // 填报人
        "filldate": "", // 填报时间
        "auditstatus": "", // 审核状态
        "auditdate": "", // 审核时间
        "auditusername": "", // 审核人
        "aowpart": "", // 工程部位
        "isdelete": 0, // 删除标识，0-未删除，1-已删除
        "file": "", // 文件地址
        "updatetime": "", // 更新时间
        "unitName": "", // 单位工程名称
        "subProjectName": "", // 分部工程名称
        "itemProjectName": "", // 分项工程名称
        "sysbhs": [ // 关联试验报告编号列表
          ""
        ]
      }
    ],
    "refreshTime": "", // 下次增量查询使用的更新时间
    "extData": "" // 扩展数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)
