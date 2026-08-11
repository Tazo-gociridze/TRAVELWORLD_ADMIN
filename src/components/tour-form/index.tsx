import React from "react";
import {
  Form,
  Input,
  Button,
  DatePicker,
  InputNumber,
  Upload,
  Image,
  Divider,
} from "antd";
import {
  UploadOutlined,
  GlobalOutlined,
  SettingOutlined,
  PictureOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import useTourFormLogic from "./hook/useTourFormLogic";
import { TourData } from "../../types/Tour/index.types";

export interface TourFormProps {
  onSubmit: (values: TourData, image?: File) => Promise<void>;
  initialValues?: TourData;
  loading?: boolean;
}

const TourForm: React.FC<TourFormProps> = ({
  onSubmit,
  initialValues,
  loading,
}) => {
  const {
    imageUrl,
    normFile,
    handleBeforeUpload,
    handleUploadChange,
    handleSubmit,
    form,
  } = useTourFormLogic({ onSubmit, initialValues });

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="id" hidden>
          <Input />
        </Form.Item>

        {/* --- ბლოკი 1: ლოკალიზაცია (Тексты) --- */}
        <div className="mb-2">
          <h3 className="mb-6 flex items-center text-lg font-bold text-gray-800">
            <GlobalOutlined className="mr-2 text-blue-500" />
            ინფორმაცია ტურის შესახებ
          </h3>

          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-3">
            <Form.Item
              label={<span className="font-medium text-gray-600">სათაური (ქართულად) 🇬🇪</span>}
              name={["title", "ka"]}
              rules={[{ required: true, message: "შეავსეთ ველი!" }]}
            >
              <Input placeholder="ტურის დასახელება" size="large" />
            </Form.Item>
            <Form.Item
              label={<span className="font-medium text-gray-600">სათაური (რუსულად) 🇷🇺</span>}
              name={["title", "ru"]}
            >
              <Input placeholder="Название тура" size="large" />
            </Form.Item>
            <Form.Item
              label={<span className="font-medium text-gray-600">სათაური (ინგლისურად) 🇬🇧</span>}
              name={["title", "en"]}
            >
              <Input placeholder="Tour title" size="large" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-3">
            <Form.Item
              label={<span className="font-medium text-gray-600">აღწერა (ქართულად)</span>}
              name={["description", "ka"]}
              rules={[{ required: true, message: "შეავსეთ ველი!" }]}
            >
              <Input.TextArea rows={4} placeholder="ტურის დეტალური აღწერა..." className="resize-none" />
            </Form.Item>
            <Form.Item
              label={<span className="font-medium text-gray-600">აღწერა (რუსულად)</span>}
              name={["description", "ru"]}
            >
              <Input.TextArea rows={4} placeholder="Подробное описание..." className="resize-none" />
            </Form.Item>
            <Form.Item
              label={<span className="font-medium text-gray-600">აღწერა (ინგლისურად)</span>}
              name={["description", "en"]}
            >
              <Input.TextArea rows={4} placeholder="Detailed description..." className="resize-none" />
            </Form.Item>
          </div>
        </div>

        <Divider />

        {/* --- ბლოკი 2: პარამეტრები (Настройки) --- */}
        <div className="mb-2">
          <h3 className="mb-6 flex items-center text-lg font-bold text-gray-800">
            <SettingOutlined className="mr-2 text-blue-500" />
            ტურის პარამეტრები
          </h3>
          
          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-3">
            <Form.Item
              label={<span className="font-medium text-gray-600">ფასი (₾)</span>}
              name="price"
              rules={[{ required: true, message: "მიუთითეთ ფასი!" }]}
            >
              <InputNumber
                size="large"
                style={{ width: "100%" }}
                min={0}
                placeholder="0.00"
              />
            </Form.Item>

            <Form.Item
              label={<span className="font-medium text-gray-600">დაწყების თარიღი</span>}
              name="start_date"
              rules={[{ required: true, message: "აირჩიეთ თარიღი!" }]}
            >
              <DatePicker size="large" style={{ width: "100%" }} placeholder="აირჩიეთ" />
            </Form.Item>

            <Form.Item
              label={<span className="font-medium text-gray-600">დასრულების თარიღი</span>}
              name="end_date"
              rules={[{ required: true, message: "აირჩიეთ თარიღი!" }]}
            >
              <DatePicker size="large" style={{ width: "100%" }} placeholder="აირჩიეთ" />
            </Form.Item>
          </div>
        </div>

        <Divider />

        {/* --- ბლოკი 3: სურათი (Медиа) --- */}
        <div className="mb-8">
          <h3 className="mb-6 flex items-center text-lg font-bold text-gray-800">
            <PictureOutlined className="mr-2 text-blue-500" />
            მთავარი სურათი
          </h3>
          
          <Form.Item
            name="image"
            valuePropName="fileList"
            getValueFromEvent={normFile}
          >
            <Upload
              beforeUpload={handleBeforeUpload}
              onChange={handleUploadChange}
              listType="picture-card"
              maxCount={1}
              className="upload-list-inline"
            >
              <div className="flex flex-col items-center justify-center text-gray-500">
                <UploadOutlined className="mb-2 text-xl" />
                <span>ატვირთვა</span>
              </div>
            </Upload>
          </Form.Item>
          
          {imageUrl && (
            <div className="mt-4 overflow-hidden rounded-lg border border-gray-200" style={{ width: 200 }}>
              <Image width={200} src={imageUrl} alt="Tour Cover" />
            </div>
          )}
        </div>

        <div className="flex justify-end pt-4">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            icon={<SaveOutlined />}
            loading={loading}
            className="h-12 px-8 text-base font-semibold"
          >
            {initialValues ? "შენახვა" : "ტურის დამატება"}
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default TourForm;