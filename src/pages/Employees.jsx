import { Card } from "../components/Card";
import { Layout } from "../components/Layout";
import pic1 from '../assets/img/pic1.jpg';
import pic2 from '../assets/img/pic2.jpg';
import pic3 from '../assets/img/pic3.jpg';
export function Employees(){
    return (
        <>
            <Layout>
                <Card name={'Mohammed'} phone={'0799342463'} email={'Mohammed@gmail.com'}>
                    <img className=' rounded-full w-35.5 h-35.5 border-2 border-gray-400 ' src={pic1} alt="" />
                </Card>
                <Card name={'Omar'} phone={'0799342463'} email={'omar_haswah@gmail.com'}>
                    <img className=' rounded-full w-35.5 h-35.5 border-2 border-gray-400 ' src={pic2} alt="" />
                </Card>
                <Card name={'Remas'} phone={'0799342463'} email={'remashaswah@gmail.com'}>
                    <img className=' rounded-full w-35.5 h-35.5 border-2 border-gray-400 ' src={pic3} alt="" />
                </Card>
            </Layout>
        </>
    )
}

