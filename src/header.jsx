import React from 'react'

function header({ handleCityChange  }) {
  return (
    <div className="flex justify-between items-center text-white">
      <div>
        <h2 className="mb-2">المدينه</h2>
        <select
          onChange={handleCityChange}
          className="bg-background_prayer text-white border border-border rounded p-2 focus:outline-none focus:ring-2 focus:ring-border hover:bg-background_prayer/80"
        >
          <option value="Cairo">القاهرة</option>
          <option value="Alexandria">الإسكندرية</option>
          <option value="Giza">الجيزة</option>
          <option value="Tanta">طنطا</option>
          <option value="Mansoura">المنصورة</option>
          <option value="Zagazig">الزقازيق</option>
          <option value="Ismailia">الإسماعيلية</option>
          <option value="Port Said">بورسعيد</option>
          <option value="Suez">السويس</option>
          <option value="Damanhur">دمنهور</option>
          <option value="Fayoum">الفيوم</option>
          <option value="Minya">المنيا</option>
          <option value="Beni Suef">بني سويف</option>
          <option value="Sohag">سوهاج</option>
          <option value="Qena">قنا</option>
          <option value="Luxor">الأقصر</option>
          <option value="Aswan">أسوان</option>
          <option value="Hurghada">الغردقة</option>
          <option value="Sharm El Sheikh">شرم الشيخ</option>
          <option value="Arish">العريش</option>
          <option value="Damietta">دمياط</option>
          <option value="Kafr El Sheikh">كفر الشيخ</option>
          <option value="Banha">بنها</option>
          <option value="Mallawi">ملوي</option>
          <option value="Marsa Matruh">مرسى مطروح</option>
        </select>
      </div>
      <div>
        <h2 className="mb-2">التاريخ</h2>
        <h2>03/09/2025</h2>
      </div>
    </div>
  );
}

export default header
