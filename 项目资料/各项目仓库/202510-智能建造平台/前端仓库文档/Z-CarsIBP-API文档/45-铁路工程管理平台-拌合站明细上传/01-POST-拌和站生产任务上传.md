# 拌和站生产任务上传

**接口地址**：`/znjz/ibp-service/api/mix/taskDetailUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：拌和站生产任务上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | MixTaskDetailDTO |
| └─ taskNo | 任务单号 |  | false | string | string |
| └─ taskStatus | 任务状态 |  | false | integer(int32) | integer(int32) |
| └─ taskStatusStr | 状态名称 |  | false | string | string |
| └─ sectionID | 拌和站标段ID |  | false | string | string |
| └─ sectionAreaId | 拌和站区域ID |  | false | string | string |
| └─ majorName | 专业名称 |  | false | string | string |
| └─ engineeringName | 工程名称 |  | false | string | string |
| └─ partName | 工程部位 |  | false | string | string |
| └─ strengthGrade | 强度等级 |  | false | string | string |
| └─ designQuantity | 设计方量 |  | false | number(double) | number(double) |
| └─ moveQuantity | 增补方量 |  | false | number(double) | number(double) |
| └─ totalQuantity | 总方量 |  | false | number(double) | number(double) |
| └─ cumulativeQuantity | 完成方量 |  | false | number(double) | number(double) |
| └─ creationTime | 创建时间 |  | false | string(date-time) | string(date-time) |
| └─ materialList | 材料列表 |  | false | array | MixMaterialDetailDTO |
| │ └─ materialBaseName | 基础材料名称 |  | false | string | string |
| │ └─ modelNumber | 材料规格 |  | false | string | string |
| │ └─ constructionMaterials | 配方重量 |  | false | number | number |
| │ └─ setDosage | 设定重量 |  | false | number | number |
| │ └─ consume | 实际消耗重量 |  | false | number | number |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBoolean |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": false
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站明细上传>)
