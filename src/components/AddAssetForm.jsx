import { useRef, useState } from "react";
import {
    Select,
    Space,
    Typography,
    Flex,
    Divider,
    Form,
    Input,
    InputNumber,
    Button,
    DatePicker,
    Result,
} from "antd";
import { useCrypto } from "../context/crypto-context";
import CoinInfo from "./CoinInfo";

const validateMessages = {
    required: "${label} is required",
    types: {
        number: "${label} is not valid number",
    },
    number: {
        range: "${label} must be between ${min} and ${max}",
    },
};

const AddAssetForm = ({ onClose }) => {
    const [form] = Form.useForm();
    const { crypto, addAsset } = useCrypto();
    const [coin, setCoin] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const assetRef = useRef();

    if (submitted) {
        return (
            <Result
                status="success"
                title="New asset adde"
                subTitle={`Added ${assetRef.current.amount} of ${coin.name} by price ${assetRef.current.price}`}
                extra={[
                    <Button type="primary" key="console" onClick={onClose}>
                        Close
                    </Button>,
                ]}
            />
        );
    }

    if (!coin) {
        return (
            <Select
                style={{ width: "100%" }}
                onSelect={(value) =>
                    setCoin(crypto.find((c) => c.id === value))
                }
                placeholder="Select coin"
                options={crypto.map((coin) => ({
                    label: coin.name,
                    value: coin.id,
                    icon: coin.icon,
                }))}
                optionRender={(option) => (
                    <Space>
                        <img
                            style={{ width: 20 }}
                            src={option.data.icon}
                            alt={option.data.label}
                        />
                        {option.data.label}
                    </Space>
                )}
            />
        );
    }

    const onFinish = (value) => {
        const newAsset = {
            id: coin.id,
            amount: value.amount,
            price: value.price,
            date: value.date?.$d && new Date(),
        };
        assetRef.current = newAsset;
        setSubmitted(true);
        addAsset(newAsset);
    };

    const handleAmountChange = (value) => {
        const price = form.getFieldValue("price");
        form.setFieldsValue({ total: +(value * price).toFixed(2) });
    };

    const handlePriceChange = (value) => {
        const amount = form.getFieldValue("amount");
        form.setFieldsValue({ total: +(value * amount).toFixed(2) });
    };

    return (
        <Form
            form={form}
            name="basic"
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 100 }}
            style={{ maxWidth: 600 }}
            initialValues={{
                price: +coin.price.toFixed(2),
            }}
            onFinish={onFinish}
            validateMessages={validateMessages}
        >
            <CoinInfo coin={coin} />

            <Divider />

            <Form.Item
                label="Amount"
                name="amount"
                rules={[
                    {
                        required: true,
                        type: "number",
                        min: 0,
                    },
                ]}
            >
                <InputNumber
                    placeholder="Enter coin amount"
                    style={{ width: "100%" }}
                    onChange={handleAmountChange}
                />
            </Form.Item>

            <Form.Item label="Price" name="price">
                <InputNumber
                    style={{ width: "100%" }}
                    onChange={handlePriceChange}
                />
            </Form.Item>

            <Form.Item label="Date & time" name="date">
                <DatePicker showTime style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item label="Total" name="total">
                <InputNumber disabled style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item label={null}>
                <Button type="primary" htmlType="submit">
                    Add asset
                </Button>
            </Form.Item>
        </Form>
    );
};

export default AddAssetForm;
