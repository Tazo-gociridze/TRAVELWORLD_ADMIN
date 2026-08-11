import React from "react";
import { Table, Button, Space, Spin } from "antd";
import type { ColumnsType } from "antd/es/table";
import { TourData } from "../../types/Tour/index.types";

interface TourListProps {
  tours: TourData[] | undefined;
  onEdit: (tour: TourData) => void;
  onDelete: (id: string) => void;
  loading: boolean;
}

const TourList: React.FC<TourListProps> = React.memo(
  ({ tours, onEdit, onDelete, loading }) => {

    const columns: ColumnsType<TourData> = [
      {
        title: "Title",
        dataIndex: "title",
        key: "title",
        width: 150,
        render: (text) => {
          // Если это объект, достаем грузинский язык (ka)
          if (typeof text === 'object' && text !== null) {
            const val = text as Record<string, string>;
            if (Object.keys(val).length === 0) return "Без названия";
            
            // Приоритет отдаем 'ka', если его нет - ищем другие ключи
            return val.ka || val.ru || val.en || "Без названия"; 
          }
          return text || "Без названия"; // Для строк, null или undefined
        },
      },
      {
        title: "Description",
        dataIndex: "description",
        key: "description",
        responsive: ["md"],
        render: (text) => {
          let content = "";

          // Обработка данных
          if (typeof text === 'object' && text !== null) {
            const val = text as Record<string, string>;
            if (Object.keys(val).length === 0) {
              content = "—"; 
            } else {
              // Приоритет отдаем 'ka'
              content = val.ka || val.ru || val.en || "—"; 
            }
          } else if (!text) {
            content = "—"; // Для null, undefined, ""
          } else {
            content = String(text); // Для нормального текста
          }

          // Отображение
          return <div className="line-clamp-4 text-wrap">{content}</div>;
        },
      },
      {
        title: "Price",
        dataIndex: "price",
        key: "price",
        width: 100,
        responsive: ["lg"],
        render: (price) => typeof price === "object" ? JSON.stringify(price) : price,
      },
      {
        title: "Start Date",
        dataIndex: "start_date",
        key: "start_date",
        render: (date: string | Date | null | undefined) => {
          if (!date) return "N/A";
          const parsedDate = new Date(date);
          return !isNaN(parsedDate.getTime())
            ? parsedDate.toLocaleDateString()
            : "N/A";
        },
      },
      {
        title: "End Date",
        dataIndex: "end_date",
        key: "end_date",
        responsive: ["md"],
        render: (date: string | Date | null | undefined) => {
          if (!date) return "N/A";
          const parsedDate = new Date(date);
          return !isNaN(parsedDate.getTime())
            ? parsedDate.toLocaleDateString()
            : "N/A";
        },
      },
      {
        title: "Action",
        key: "action",
        width: 200,
        render: (_, record) => (
          <Space size="middle">
            <Button type="primary" onClick={() => onEdit(record)}>
              Edit
            </Button>
            <Button
              type="primary"
              danger
              onClick={() => onDelete(record.id || "")}
            >
              Delete
            </Button>
          </Space>
        ),
      },
    ];

    return (
      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={tours}
          rowKey="id"
          scroll={{ x: true }}
        />
      </Spin>
    );
  }
);

export default TourList;