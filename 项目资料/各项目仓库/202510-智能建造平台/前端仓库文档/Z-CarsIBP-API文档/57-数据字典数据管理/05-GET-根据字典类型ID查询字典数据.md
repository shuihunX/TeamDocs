# 根据字典类型ID查询字典数据

**接口地址**：`/znjz/ibp-service/api/dict/data/type/{typeId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据字典类型ID查询字典数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| typeId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListDictDataVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | DictDataVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | 字典数据ID | integer(int64) | integer(int64) |
| └─ dictTypeId | 字典类型ID | integer(int64) | integer(int64) |
| └─ dictLabel | 字典标签 | string | string |
| └─ dictValue | 字典值 | string | string |
| └─ sortOrder | 排序 | integer(int32) | integer(int32) |
| └─ status | 状态(0:禁用 1:启用) | integer(int32) | integer(int32) |
| └─ remark | 备注 | string | string |
| └─ tagType | 标签类型(success/info/warning/danger) | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "createTime": "", // 创建时间
      "updateTime": "", // 修改时间
      "id": 0, // 字典数据ID
      "dictTypeId": 0, // 字典类型ID
      "dictLabel": "", // 字典标签
      "dictValue": "", // 字典值
      "sortOrder": 0, // 排序
      "status": 0, // 状态(0:禁用 1:启用)
      "remark": "", // 备注
      "tagType": "" // 标签类型(success/info/warning/danger)
    }
  ]
}
```

[返回目录](<../目录.md#tag-数据字典数据管理>)
