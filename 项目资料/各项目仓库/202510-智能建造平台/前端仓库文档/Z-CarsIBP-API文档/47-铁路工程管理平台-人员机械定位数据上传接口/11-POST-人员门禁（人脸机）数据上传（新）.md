# 人员门禁（人脸机）数据上传（新）

**接口地址**：`/znjz/ibp-service/api/machine/new/pac/upload`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：新接口规范，入参使用 siteCode + deviceCode，根据 siteCode 查 siteId 并校验工点权限后发往新交换机

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | NewAccessSwipeDTO |
| └─ siteCode | 工点编码 |  | true | string | string |
| └─ siteId | 工点ID，由服务端根据 siteCode 填充，前端无需传入（传入也会被覆盖） |  | false | integer(int64) | integer(int64) |
| └─ deviceCode | 门禁设备编码，平台登记备案 |  | true | string | string |
| └─ personId | 人员ID，3.2下载的人员uuid，临时访客时为2.4临时人员id |  | true | string | string |
| └─ cardNo | 门禁卡号，现场门禁系统内部id或唯一不变的门禁卡号 |  | true | string | string |
| └─ recordType | 身份认证方式：1.刷卡 2.人脸识别 |  | true | integer(int32) | integer(int32) |
| └─ facebin | 人脸图片，身份认证方式为2时必填；Base64 + SM4 加密 |  | false | string | string |
| └─ inOutType | 进出方向：1.进 2.出 |  | true | integer(int32) | integer(int32) |
| └─ swipeStatus | 进出状态：0.失败 1.成功 |  | false | string | string |
| └─ updateTime | 出入场时间，数据采集时间，格式：yyyy-MM-dd HH:mm:ss |  | true | string(date-time) | string(date-time) |
| └─ realTimeType | 是否实时数据：1.实时 2.补录数据 |  | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultString |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)
