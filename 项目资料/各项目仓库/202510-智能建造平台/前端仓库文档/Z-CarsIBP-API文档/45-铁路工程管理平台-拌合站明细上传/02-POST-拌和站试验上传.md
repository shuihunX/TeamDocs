# 拌和站试验上传

**接口地址**：`/znjz/ibp-service/api/mix/experimentalDetailUpload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：拌和站试验上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | MixExperimentalDetailsDTO |
| └─ sectionID | 拌和站标段ID |  | false | string | string |
| └─ experimentalTypeId | 试验类型ID |  | false | string | string |
| └─ experimentalName | 试验名称 |  | false | string | string |
| └─ experimentalNum | 试验总次数 |  | false | integer(int32) | integer(int32) |
| └─ type | 试验类型(1-平行,2-见证) |  | false | integer(int32) | integer(int32) |
| └─ testNum | 平行/见证次数 |  | false | integer(int32) | integer(int32) |
| └─ testRatio | 平行/见证比率 |  | false | number(double) | number(double) |
| └─ standardWitnessRate | 标准平行/见证率 |  | false | number(double) | number(double) |
| └─ isSatisfied | 是否满足 |  | false | integer(int32) | integer(int32) |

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
