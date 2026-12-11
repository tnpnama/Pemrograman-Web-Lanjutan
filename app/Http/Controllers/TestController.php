<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TestController extends Controller
{
    public function Nama()
    {
        return "Bilal Isfahani Syabillah";
    }

    public function sapa($nama)
    {
        return "Halo, " . $nama . "7020230059";
    }
}